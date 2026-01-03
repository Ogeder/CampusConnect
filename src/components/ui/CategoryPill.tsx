import React from 'react';
import { cn } from '@/lib/utils';

interface CategoryPillProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export function CategoryPill({ label, isActive, onClick, icon }: CategoryPillProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap",
        "transition-all duration-200 tap-target",
        isActive
          ? "gradient-secondary text-secondary-foreground shadow-glow"
          : "bg-muted text-muted-foreground hover:bg-muted/80"
      )}
    >
      {icon}
      {label}
    </button>
  );
}
