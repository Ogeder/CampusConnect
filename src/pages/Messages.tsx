import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';

const mockConversations = [
  {
    id: '1',
    user: { id: '1', name: 'Alex', avatar: 'alex' },
    lastMessage: 'Is the bicycle still available?',
    time: '2m ago',
    unread: 2,
  },
  {
    id: '2',
    user: { id: '2', name: 'Jordan', avatar: 'jordan' },
    lastMessage: 'I can pick it up tomorrow',
    time: '1h ago',
    unread: 0,
  },
  {
    id: '3',
    user: { id: '3', name: 'Taylor', avatar: 'taylor' },
    lastMessage: 'Thanks for the quick response!',
    time: '3h ago',
    unread: 0,
  },
  {
    id: '4',
    user: { id: '4', name: 'Morgan', avatar: 'morgan' },
    lastMessage: 'Would you accept R40?',
    time: 'Yesterday',
    unread: 1,
  },
];

export default function Messages() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-foreground">Messages</h1>
            <button className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <Plus className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search conversations..."
              className="pl-12 h-12 rounded-xl bg-muted border-0"
            />
          </div>
        </div>
      </header>

      {/* Conversations List */}
      <div className="px-4 py-4 pb-24">
        <div className="space-y-3">
          {mockConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => navigate(`/chat/${conversation.id}`)}
              className="flex items-center gap-3 p-4 rounded-2xl bg-card shadow-card cursor-pointer hover:shadow-glow transition-all"
            >
              <div className="relative">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conversation.user.avatar}`}
                  alt={conversation.user.name}
                  className="w-14 h-14 rounded-full"
                />
                {conversation.unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-secondary text-xs text-secondary-foreground flex items-center justify-center font-bold">
                    {conversation.unread}
                  </span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{conversation.user.name}</h3>
                  <span className="text-xs text-muted-foreground">{conversation.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate mt-1">
                  {conversation.lastMessage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
