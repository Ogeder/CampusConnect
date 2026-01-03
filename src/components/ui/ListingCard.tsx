import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Listing } from '@/types';

interface ListingCardProps {
  listing: Listing;
  onFavorite?: (id: string) => void;
  onClick?: () => void;
  variant?: 'default' | 'compact';
}

export function ListingCard({ listing, onFavorite, onClick, variant = 'default' }: ListingCardProps) {
  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavorite?.(listing.id);
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group bg-card rounded-3xl p-4 cursor-pointer transition-all duration-300",
        "shadow-card hover:shadow-elevated hover:scale-[1.02]"
      )}
    >
      {/* Image with rounded corners inside card */}
      <div className="relative mb-3">
        <img
          src={listing.images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'}
          alt={listing.title}
          className={cn(
            "w-full object-cover rounded-2xl",
            variant === 'compact' ? "h-32" : "h-48"
          )}
        />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className={cn(
            "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center",
            "backdrop-blur-md transition-all duration-200",
            listing.is_favorited
              ? "bg-primary text-primary-foreground"
              : "bg-card/80 text-foreground hover:bg-card"
          )}
        >
          <Heart className={cn("w-4 h-4", listing.is_favorited && "fill-current")} />
        </button>
      </div>

      {/* Content */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          {/* Category Badge */}
          <span className="text-xs px-2 py-1 bg-accent/20 text-accent-foreground rounded-full capitalize">
            {listing.category}
          </span>
          
          {/* Listing Fee */}
          <span className="text-xs text-muted-foreground">
            Fee: R{listing.listing_fee?.toFixed(2)}
          </span>
        </div>
        
        {/* Price - Bold, prominent */}
        <h3 className="text-lg font-bold text-card-foreground">
          R{listing.price}
        </h3>
        
        {/* Title & Location */}
        <p className="text-sm font-medium text-card-foreground truncate">{listing.title}</p>
        
        <div className="flex items-center gap-1 text-muted-foreground">
          <MapPin className="w-3 h-3" />
          <span className="text-sm truncate">{listing.location}</span>
        </div>

        {/* Seller info */}
        {listing.seller && (
          <div className="flex items-center gap-2 pt-2">
            <img
              src={listing.seller.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${listing.seller.id}`}
              alt={listing.seller.full_name}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-xs text-muted-foreground">{listing.seller.full_name}</span>
          </div>
        )}
      </div>
    </div>
  );
}
