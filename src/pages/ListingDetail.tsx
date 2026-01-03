import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, MapPin, Calendar, MessageCircle, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockListings } from '@/data/mockData';

export default function ListingDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isFavorited, setIsFavorited] = useState(false);

  // Find the listing
  const listing = mockListings.find(l => l.id === id) || mockListings[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Image Header */}
      <div className="relative h-80">
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Header Actions */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full glass flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                isFavorited ? 'bg-accent' : 'glass'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'text-accent-foreground fill-current' : 'text-foreground'}`} />
            </button>
            <button className="w-10 h-10 rounded-full glass flex items-center justify-center">
              <Share2 className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 -mt-8 relative">
        <div className="bg-card rounded-t-3xl p-6 shadow-card">
          {/* Title & Price */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs text-secondary font-medium uppercase">{listing.category}</span>
              <h1 className="text-2xl font-bold text-foreground mt-1">{listing.title}</h1>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">R{listing.price}</p>
              {listing.price_type === 'auction' && (
                <span className="text-xs text-muted-foreground">Current bid</span>
              )}
            </div>
          </div>

          {/* Location & Date */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{listing.location}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{new Date(listing.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Seller */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-muted mb-6">
            <img
              src={listing.seller?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${listing.seller_id}`}
              alt={listing.seller?.full_name}
              className="w-12 h-12 rounded-full"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">{listing.seller?.full_name || 'Unknown'}</h3>
              <p className="text-sm text-muted-foreground">Seller</p>
            </div>
            <Button
              onClick={() => navigate(`/chat/${listing.seller_id}`)}
              variant="outline"
              size="sm"
              className="rounded-full"
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              Chat
            </Button>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-2">Description</h3>
            <p className="text-muted-foreground">{listing.description}</p>
          </div>

          {/* Events Section (for context) */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-2">Explore Events Soon!</h3>
            <p className="text-sm text-muted-foreground">Campus Activities</p>
            <p className="text-xs text-muted-foreground">March 15, 2022 • Virtual</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 rounded-xl"
            >
              Post Item
            </Button>
          </div>

          <Button
            onClick={() => navigate('/listings')}
            className="w-full h-12 rounded-xl gradient-secondary text-secondary-foreground"
          >
            View More Listings
          </Button>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 pb-safe glass border-t border-border">
        <div className="flex gap-3">
          <Button
            onClick={() => navigate(`/chat/${listing.seller_id}`)}
            variant="outline"
            className="flex-1 h-14 rounded-xl"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Inquire
          </Button>
          <Button
            className="flex-1 h-14 rounded-xl gradient-primary text-primary-foreground"
          >
            <DollarSign className="w-5 h-5 mr-2" />
            Order Now
          </Button>
        </div>
      </div>
    </div>
  );
}
