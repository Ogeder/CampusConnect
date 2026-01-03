import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface UserProfile {
  id: string;
  fullName: string;
  studentNumber: string;
  university: string;
  email: string;
  profileImageUrl?: string;
  emailVerified: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isEduEmail: (email: string) => boolean;
  // OTP related - Supabase built-in
  sendOTP: (email: string) => Promise<{ error: Error | null }>;
  verifyOTP: (email: string, otp: string) => Promise<{ error: Error | null; success: boolean }>;
  // Auth flows
  startSignUp: (email: string) => Promise<{ error: Error | null }>;
  completeSignUp: (
    email: string, 
    password: string, 
    fullName: string, 
    studentNumber: string, 
    university: string
  ) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  // Profile
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Whitelist of academic email domains (explicit universities)
const EDU_DOMAINS = [
  // Global
  '.edu',        // USA
  '.ac.uk',      // United Kingdom
  '.edu.au',     // Australia
  '.edu.sg',     // Singapore
  '.ac.nz',      // New Zealand
  '.edu.cn',     // China
  '.ac.in',      // India
  '.edu.mx',     // Mexico
  '.edu.br',     // Brazil
  '.ac.jp',      // Japan
  '.edu.hk',     // Hong Kong
  '.edu.my',     // Malaysia
  '.ac.ke',      // Kenya
  '.ac.tz',      // Tanzania

  // South Africa – Public Universities
  '@myuct.ac.za',  // UCT student emails
  '@wits.ac.za',
  '@sun.ac.za',
  '@up.ac.za',
  '@uj.ac.za',
  '@ukzn.ac.za',
  '@unisa.ac.za',
  '@ufs.ac.za',
  '@nwu.ac.za',
  '@ru.ac.za',
  '@ul.ac.za',
  '@uwc.ac.za',
  '@mandela.ac.za',
  '@univen.ac.za',
  '@unizulu.ac.za',
  '@mut.ac.za',
  '@smu.ac.za',
  '@spu.ac.za',
  '@ump.ac.za',
  '@cput.ac.za',
  '@dut.ac.za',
  '@tut.ac.za',
  '@cut.ac.za',
  '@vut.ac.za'
];

// Store verified emails temporarily for the signup flow
const verifiedEmails = new Set<string>();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const isEduEmail = (email: string): boolean => {
    const lowerEmail = email.toLowerCase();
    return EDU_DOMAINS.some(domain => lowerEmail.endsWith(domain));
  };

  // Send OTP using Supabase built-in magic link
  const sendOTP = async (email: string): Promise<{ error: Error | null }> => {
    if (!isEduEmail(email)) {
      return { error: new Error('Please use a valid student email address (.edu, .ac.uk, etc.)') };
    }

    // Use deployed domain for production, fallback to current origin for local dev
    const productionDomain = 'https://campus-connect-three-olive.vercel.app';
    const redirectTo = window.location.hostname === 'localhost' 
      ? `${window.location.origin}/auth?tab=signup`
      : `${productionDomain}/auth?tab=signup`;

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectTo,
        shouldCreateUser: true,
      },
    });

    if (error) {
      console.error('Failed to send magic link:', error);
      return { error: new Error('Failed to send verification email. Please try again.') };
    }

    return { error: null };
  };

  // Verify OTP using Supabase - this creates a session if successful
  const verifyOTP = async (email: string, otp: string): Promise<{ error: Error | null; success: boolean }> => {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: 'email'
    });

    if (error) {
      return { error: new Error('Invalid verification code. Please try again.'), success: false };
    }

    // Mark email as verified for the signup flow
    verifiedEmails.add(email.toLowerCase());
    
    // If a session was created (user exists), they're now logged in
    if (data.session) {
      return { error: null, success: true };
    }
    
    return { error: null, success: true };
  };

  // Start sign-up flow (email + OTP)
const startSignUp = async (email: string): Promise<{ error: Error | null }> => {
  try {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        shouldCreateUser: true,
      },
    });

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Signup error:', error);
    return { 
      error: error instanceof Error 
        ? error 
        : new Error('Failed to send verification code') 
    };
  }
};

  // Complete sign-up after OTP verification
  const completeSignUp = async (
    email: string,
    password: string,
    fullName: string,
    studentNumber: string,
    university: string
  ): Promise<{ error: Error | null }> => {
    const normalizedEmail = email.toLowerCase();

    // If email was verified on this device, we keep a flag; if the user refreshed,
    // they may still be signed in from the OTP session.
    const sessionEmail = session?.user?.email?.toLowerCase();
    const hasOtpVerification = verifiedEmails.has(normalizedEmail) || sessionEmail === normalizedEmail;

    if (!hasOtpVerification) {
      return { error: new Error('Email not verified. Please complete OTP verification first.') };
    }

    // Setting a password + metadata for the already-verified OTP user.
    // This avoids sending a separate "confirm email" link that can redirect away.
    const { error } = await supabase.auth.updateUser({
      password,
      data: {
        full_name: fullName,
        student_number: studentNumber,
        university,
        email_verified: true,
      },
    });

    // Clean up verified email
    verifiedEmails.delete(normalizedEmail);

    return { error };
  };

  const signIn = async (email: string, password: string): Promise<{ error: Error | null }> => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    return { error };
  };

  const signOut = async (): Promise<void> => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  const updateProfile = async (updates: Partial<UserProfile>): Promise<{ error: Error | null }> => {
    console.log('Update profile with:', updates);
    return { error: null };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isEduEmail,
        sendOTP,
        verifyOTP,
        startSignUp,
        completeSignUp,
        signIn,
        signOut,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}