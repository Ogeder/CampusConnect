import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home as HomeIcon, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockListings } from '@/data/mockData';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HomeIcon className="w-5 h-5 text-foreground" />
            <h1 className="text-xl font-bold text-foreground">CampusConnect</h1>
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-card"
          >
            <User className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* Listings Feed */}
      <main className="px-5 pt-2 flex flex-col gap-5">
        {mockListings.map((listing) => (
          <div 
            key={listing.id} 
            className="bg-card rounded-3xl p-4 shadow-card transition-all duration-300 hover:shadow-elevated"
          >
            {/* Image with rounded corners inside card */}
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-48 object-cover rounded-2xl mb-3"
            />
            
            {/* Content */}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-card-foreground">R{listing.price}/month</h3>
              <p className="text-sm text-muted-foreground">{listing.location}</p>
            </div>
            
            {/* Buttons Row - Pill shaped */}
            <div className="flex gap-3">
              <Button
                onClick={() => console.log('Order clicked')}
                className="flex-1 h-12 rounded-xl font-semibold"
              >
                Order
              </Button>
              <Button
                onClick={() => navigate('/post')}
                variant="secondary"
                className="flex-1 h-12 rounded-xl font-semibold"
              >
                Post Item
              </Button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
