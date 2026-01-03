import React from 'react';
import { Percent, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Deal } from '@/types';

interface DealCardProps {
  deal: Deal;
  onClaim?: (id: string) => void;
}

export function DealCard({ deal, onClaim }: DealCardProps) {
  const daysRemaining = Math.ceil(
    (new Date(deal.valid_until).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="rounded-2xl overflow-hidden bg-card shadow-card transition-all duration-300 hover:shadow-glow">
      <div className="relative h-32">
        <img
          src={deal.image_url}
          alt={deal.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        
        {/* Discount Badge */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full gradient-accent flex items-center gap-1">
          <Percent className="w-3 h-3 text-accent-foreground" />
          <span className="text-sm font-bold text-accent-foreground">{deal.discount_percentage}% OFF</span>
        </div>
      </div>

      <div className="p-4">
        <p className="text-xs text-secondary font-semibold">{deal.business_name}</p>
        <h3 className="font-bold text-foreground mt-1">{deal.title}</h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{deal.description}</p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{daysRemaining > 0 ? `${daysRemaining} days left` : 'Expired'}</span>
          </div>
          
          {deal.promo_code && (
            <div className="px-2 py-1 rounded bg-muted text-xs font-mono">
              {deal.promo_code}
            </div>
          )}
        </div>

        <Button
          onClick={() => onClaim?.(deal.id)}
          size="sm"
          className="w-full mt-3 gradient-accent text-accent-foreground hover:opacity-90"
          disabled={daysRemaining <= 0}
        >
          {daysRemaining > 0 ? 'Claim Deal' : 'Expired'}
        </Button>
      </div>
    </div>
  );
}
