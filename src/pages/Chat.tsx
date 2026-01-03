import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Phone, MoreVertical, Send, Image, Smile } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const mockMessages = [
  { id: '1', senderId: 'other', text: 'Hey! Is the bicycle still available?', time: '2:30 PM' },
  { id: '2', senderId: 'me', text: 'Yes, it is! Are you interested?', time: '2:32 PM' },
  { id: '3', senderId: 'other', text: 'Definitely! Can I see it today?', time: '2:33 PM' },
  { id: '4', senderId: 'me', text: 'Sure! I\'m free after 4 PM. Where would you like to meet?', time: '2:35 PM' },
  { id: '5', senderId: 'other', text: 'How about the student center?', time: '2:36 PM' },
];

export default function Chat() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);

  const handleSend = () => {
    if (!message.trim()) return;
    
    setMessages([
      ...messages,
      {
        id: Date.now().toString(),
        senderId: 'me',
        text: message,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      },
    ]);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-3">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`}
                alt="User"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h2 className="font-semibold text-foreground">Alex</h2>
                <p className="text-xs text-green-500">Online</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <Phone className="w-5 h-5 text-foreground" />
            </button>
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <MoreVertical className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.senderId === 'me'
                  ? 'gradient-secondary text-secondary-foreground rounded-br-sm'
                  : 'bg-muted text-foreground rounded-bl-sm'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${
                msg.senderId === 'me' ? 'text-secondary-foreground/70' : 'text-muted-foreground'
              }`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="sticky bottom-0 glass border-t border-border p-4 pb-safe">
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
            <Image className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="flex-1 relative">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="pr-12 h-12 rounded-full bg-muted border-0"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2">
              <Smile className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <Button
            onClick={handleSend}
            size="icon"
            className="w-12 h-12 rounded-full gradient-primary"
          >
            <Send className="w-5 h-5 text-primary-foreground" />
          </Button>
        </div>
      </div>
    </div>
  );
}
