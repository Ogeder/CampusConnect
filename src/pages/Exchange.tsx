import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryPill } from '@/components/ui/CategoryPill';
import { mockListings, mockEvents } from '@/data/mockData';
import { EventCard } from '@/components/ui/EventCard';

const tabs = ['Exchange', 'Hype', 'Events'];

export default function Exchange() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Exchange');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border">
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-foreground">CampusConnect</h1>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => navigate('/post')}
                size="sm"
                className="gradient-secondary text-secondary-foreground"
              >
                <Plus className="w-4 h-4 mr-1" />
                Post New
              </Button>
              <button
                onClick={() => navigate('/profile')}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
              >
                <User className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {tabs.map((tab) => (
              <CategoryPill
                key={tab}
                label={tab}
                isActive={activeTab === tab}
                onClick={() => setActiveTab(tab)}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-4 pb-24">
        {activeTab === 'Exchange' && (
          <div className="space-y-4">
            {mockListings.slice(0, 4).map((listing) => (
              <div
                key={listing.id}
                onClick={() => navigate(`/listing/${listing.id}`)}
                className="flex gap-4 p-3 rounded-2xl bg-card shadow-card cursor-pointer hover:shadow-glow transition-all"
              >
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground">{listing.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{listing.description}</p>
                  <Button size="sm" className="mt-2 h-7 text-xs gradient-secondary text-secondary-foreground">
                    Inquire
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Hype' && (
          <div className="space-y-4">
            <p className="text-center text-muted-foreground py-8">
              Hype deals and promotions coming soon!
            </p>
          </div>
        )}

        {activeTab === 'Events' && (
          <div className="space-y-4">
            {mockEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onRSVP={(id) => console.log('RSVP:', id)}
                onMoreInfo={(id) => navigate(`/event/${id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
