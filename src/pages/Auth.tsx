import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

type AuthMode = 'login' | 'signup';

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const {
    user,
    loading: authLoading,
    signIn,
    startSignUp,
    verifyOTP,
    completeSignUp,
    isEduEmail,
  } = useAuth();
  
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentNumber: '',
    university: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'signup') {
      setMode('signup');
    }
    if (tab === 'login') {
      setMode('login');
    }
  }, [location.search]);

  useEffect(() => {
    if (!location.hash) return;

    const hash = location.hash.startsWith('#') ? location.hash.slice(1) : location.hash;
    const params = new URLSearchParams(hash);

    const error = params.get('error');
    const errorCode = params.get('error_code');
    const rawDescription = params.get('error_description') ?? '';

    if (!error) return;

    const description = decodeURIComponent(rawDescription.replace(/\+/g, ' '));

    toast({
      title: errorCode === 'otp_expired' ? 'Link expired' : 'Verification link failed',
      description:
        errorCode === 'otp_expired'
          ? 'That magic link has expired. Please request a new verification link.'
          : description || 'Please try again.',
      variant: 'destructive',
    });

    setMode('signup');
    // Clear hash so the toast doesn't repeat on refresh
    window.history.replaceState(null, '', `${location.pathname}${location.search}`);
  }, [location.hash, location.pathname, location.search, toast]);

  useEffect(() => {
    // Handle authenticated user
    if (!authLoading && user) {
      // Redirect to home if user is authenticated
      navigate('/home', { replace: true });
    }
  }, [authLoading, user, navigate, toast]);


const handleSignUp = async (e: React.FormEvent) => {
  e.preventDefault();

  // Basic validation
  if (!formData.fullName || !formData.email || !formData.studentNumber || !formData.university) {
    toast({
      title: 'Error',
      description: 'Please fill in all required fields.',
      variant: 'destructive',
    });
    return;
  }

  if (!isEduEmail(formData.email)) {
    toast({
      title: 'Invalid email',
      description: 'Please use a valid university email address.',
      variant: 'destructive',
    });
    return;
  }

  setLoading(true);
  try {
    const { error } = await startSignUp(formData.email);
    
    if (error) {
      throw error;
    }

    toast({
      title: 'Check your email',
      description: 'We’ve sent a verification code to your email.',
    });

    // Optionally, you might want to store the email in local storage
    // to pre-fill it in the next step
    localStorage.setItem('signupEmail', formData.email);
    
  } catch (error: any) {
    console.error('Signup error:', error);
    toast({
      title: 'Signup failed',
      description: error.message || 'Failed to send verification code. Please try again.',
      variant: 'destructive',
    });
  } finally {
    setLoading(false);
  }
};

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!formData.email || !formData.password) {
    toast({
      title: 'Error',
      description: 'Please enter both email and password',
      variant: 'destructive',
    });
    return;
  }

  setLoading(true);
  try {
    const { error } = await signIn(formData.email, formData.password);
    
    if (error) {
      toast({
        title: 'Login Failed',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Welcome back!',
        description: 'Successfully logged in.',
      });
      navigate('/home');
    }
  } catch (error) {
    console.error('Login error:', error);
    toast({
      title: 'Error',
      description: 'Something went wrong. Please try again.',
      variant: 'destructive',
    });
  } finally {
    setLoading(false);
  }
};

  const resetSignUp = () => {
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      studentNumber: '',
      university: '',
    });
  };

  const renderLoginForm = () => (
    <form onSubmit={handleLogin} className="w-full space-y-6">
      {/* Email Input */}
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="pl-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
        </div>
      </div>

      {/* Password Input */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label htmlFor="password" className="text-sm font-medium text-foreground">Password</label>
          <button type="button" className="text-sm text-primary hover:underline">
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="pl-12 pr-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Eye className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-base font-medium"
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );

  const renderSignUpForm = () => (
    <form onSubmit={handleSignUp} className="w-full space-y-5">
      <div className="space-y-2">
        <label htmlFor="fullName" className="text-sm font-medium text-foreground">Full Name</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="fullName"
            type="text"
            placeholder="John Doe"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="pl-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="pl-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="studentNumber" className="text-sm font-medium text-foreground">Student Number</label>
        <div className="relative">
          <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="studentNumber"
            type="text"
            placeholder="e.g., STU123456"
            value={formData.studentNumber}
            onChange={(e) => setFormData({ ...formData, studentNumber: e.target.value })}
            className="pl-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="university" className="text-sm font-medium text-foreground">University</label>
        <div className="relative">
          <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="university"
            type="text"
            placeholder="e.g., University of Cape Town"
            value={formData.university}
            onChange={(e) => setFormData({ ...formData, university: e.target.value })}
            className="pl-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium text-foreground">Password</label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="pl-12 pr-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
            minLength={6}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Eye className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            id="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="pl-12 pr-12 h-14 rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
            required
            minLength={6}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-base font-medium mt-4"
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </Button>
    </form>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">CampusConnect</h1>
          <p className="text-muted-foreground mt-2">
            {mode === 'login' ? 'Welcome back!' : 'Create your account'}
          </p>
        </div>

        {/* Form Content */}
        {mode === 'login' ? renderLoginForm() : renderSignUpForm()}

        {/* Divider - Only show on login */}
        {mode === 'login' && (
          <>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4">
              <Button type="button" variant="outline" className="h-12 rounded-xl border border-border">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
              </Button>
              <Button type="button" variant="outline" className="h-12 rounded-xl border border-border">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                </svg>
                Facebook
              </Button>
            </div>
          </>
        )}

        {/* Toggle Auth Mode Link */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              resetSignUp();
            }}
            className="text-primary hover:underline font-medium"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
        
        {/* Terms and Conditions */}
        <p className="text-center text-xs text-muted-foreground mt-4 px-4">
          By signing in with an account, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
