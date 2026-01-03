import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Edit2, Grid, Heart, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryPill } from '@/components/ui/CategoryPill';
import { useAuth } from '@/contexts/AuthContext';
import { mockListings } from '@/data/mockData';

export default function Profile() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const userListings = mockListings.slice(0, 4);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-xl font-bold text-foreground">Profile</h1>
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      {/* Profile Info */}
      <div className="px-4 py-6">
        <div className="flex flex-col items-center">
          <div className="relative">
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id || 'demo'}`}
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-primary"
            />
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
              <Edit2 className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
          
          <h2 className="text-2xl font-bold text-foreground mt-4">
            {user?.user_metadata?.full_name || 'Alex Johnson'}
          </h2>
          <p className="text-muted-foreground">@campus_explorer</p>

          {/* Tags */}
          <div className="flex gap-2 mt-3">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
              #Listings
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
              #Events
            </span>
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
              #Campus
            </span>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">150</p>
              <p className="text-sm text-muted-foreground">listings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">10k</p>
              <p className="text-sm text-muted-foreground">followers</p>
            </div>
          </div>

          <Button
            onClick={() => navigate('/profile/edit')}
            variant="outline"
            className="mt-6 rounded-xl"
          >
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 pb-4">
        <div className="flex gap-4 border-b border-border">
          <button className="flex items-center gap-2 pb-3 border-b-2 border-primary text-primary">
            <Grid className="w-4 h-4" />
            <span className="text-sm font-medium">Photos</span>
          </button>
          <button className="flex items-center gap-2 pb-3 text-muted-foreground">
            <Heart className="w-4 h-4" />
            <span className="text-sm font-medium">Favorites</span>
          </button>
          <button className="flex items-center gap-2 pb-3 text-muted-foreground">
            <Tag className="w-4 h-4" />
            <span className="text-sm font-medium">Videos</span>
          </button>
        </div>
      </div>

      {/* User Photos/Listings */}
      <div className="px-4 pb-24">
        <div className="grid grid-cols-2 gap-3">
          {userListings.map((listing) => (
            <div
              key={listing.id}
              onClick={() => navigate(`/listing/${listing.id}`)}
              className="aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={listing.images[0]}
                alt={listing.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Sign Out Button */}
      <div className="fixed bottom-20 left-4 right-4">
        <Button
          onClick={handleSignOut}
          variant="outline"
          className="w-full rounded-xl border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
        >
          Sign Out
        </Button>
      </div>
    </div>
  );
}
