import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { CategoryPill } from '@/components/ui/CategoryPill';
import { ListingCard } from '@/components/ui/ListingCard';
import { mockListings } from '@/data/mockData';
import type { ListingCategory } from '@/types';

const tabs = ['All Listings', 'Photos', 'Favorites', 'Post Item'];

const categories: ListingCategory[] = ['all', 'accommodation', 'business', 'tutoring', 'marketplace', 'events'];

export default function Discover() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All Listings');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ListingCategory>('all');
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);

  const filteredListings = useMemo(() => {
    let result = [...mockListings];
    
    // Apply favorites filter
    if (activeTab === 'Favorites') {
      result = result.filter(l => l.is_favorited);
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      result = result.filter(l => l.category === selectedCategory);
    }
    
    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        l => l.title.toLowerCase().includes(query) || 
             l.description.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [activeTab, selectedCategory, searchQuery]);

  const handleFavorite = (id: string) => {
    // TODO: Implement with Supabase
    console.log('Toggle favorite:', id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border">
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-foreground">CampusConnect</h1>
            <button
              onClick={() => navigate('/profile')}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            >
              <User className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {tabs.map((tab) => (
              <CategoryPill
                key={tab}
                label={tab}
                isActive={activeTab === tab}
                onClick={() => {
                  if (tab === 'Post Item') {
                    navigate('/post');
                  } else {
                    setActiveTab(tab);
                  }
                }}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Search and Filter */}
      <div className="px-4 py-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search listings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 rounded-xl bg-muted border-0"
          />
          <button 
            onClick={() => setShowCategoryFilter(!showCategoryFilter)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-muted-foreground/10"
          >
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Category Filter */}
        {showCategoryFilter && (
          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-sm rounded-full capitalize ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted-foreground/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Active Filters */}
        {(selectedCategory !== 'all' || searchQuery) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Filtered by:</span>
            {selectedCategory !== 'all' && (
              <span className="px-2 py-1 bg-muted rounded-full text-xs">
                {selectedCategory}
              </span>
            )}
            {searchQuery && (
              <span className="px-2 py-1 bg-muted rounded-full text-xs">
                Search: "{searchQuery}"
              </span>
            )}
            <button 
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="ml-auto text-sm text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Listings Grid */}
      <div className="px-4 pb-24">
        <div className="grid grid-cols-2 gap-3">
          {filteredListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onFavorite={handleFavorite}
              onClick={() => navigate(`/listing/${listing.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
