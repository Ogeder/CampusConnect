import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-primary flex flex-col relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-secondary/30 animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 rounded-full bg-accent/30 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-20 w-24 h-24 rounded-full bg-primary-foreground/10 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 right-10 w-12 h-12 rounded-full bg-secondary/20 animate-float" style={{ animationDelay: '0.5s' }} />
      </div>


      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Don't Miss the Move.
        </h1>
        <p className="text-lg text-muted-foreground max-w-xs">
          The exclusive marketplace verified by your student ID. Buy, sell, and connect safely.
        </p>

        {/* Illustration */}
        <div className="my-12 relative">
          <div className="w-48 h-48 relative">
            <img
              src="/student.jpg"
              alt="Students"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-primary/50 to-transparent" />
          </div>
        </div>
      </div>

      {/* Explore Button */}
      <div className="p-8 pb-12">
        <Button
          onClick={() => navigate('/auth')}
          className="w-full h-14 rounded-2xl bg-secondary text-secondary-foreground text-lg font-semibold hover:bg-secondary/90 shadow-lg"
        >
          Join the Inner Circle
        </Button>
      </div>
    </div>
  );
}
