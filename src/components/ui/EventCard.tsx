import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Event } from '@/types';

interface EventCardProps {
  event: Event;
  onRSVP?: (id: string) => void;
  onMoreInfo?: (id: string) => void;
}

export function EventCard({ event, onRSVP, onMoreInfo }: EventCardProps) {
  return (
    <div className="rounded-2xl overflow-hidden bg-card shadow-card transition-all duration-300 hover:shadow-glow">
      {/* Image */}
      <div className="relative h-40">
        <img
          src={event.image_url}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        
        {/* Date Badge */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full gradient-secondary text-xs font-semibold text-secondary-foreground">
          {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-foreground">{event.title}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{event.description}</p>

        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{event.location}</span>
          </div>
          {event.attendees_count && (
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{event.attendees_count}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            onClick={() => onRSVP?.(event.id)}
            size="sm"
            className="flex-1 gradient-secondary text-secondary-foreground hover:opacity-90"
          >
            RSVP
          </Button>
          <Button
            onClick={() => onMoreInfo?.(event.id)}
            size="sm"
            variant="outline"
            className="flex-1"
          >
            More Info
          </Button>
        </div>
      </div>
    </div>
  );
}
