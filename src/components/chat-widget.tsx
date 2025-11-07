'use client';

import { useState } from 'react';
import { MessageSquare, Send, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import Logo from './logo';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'agent';
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hello! How can I help you book an appointment today?', sender: 'agent' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newUserMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const agentResponse: Message = {
        id: Date.now() + 1,
        text: "Thanks for your message! An agent will be with you shortly. For urgent matters, please call us at (123) 456-7890.",
        sender: 'agent',
      };
      setMessages((prev) => [...prev, agentResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
          size="icon"
        >
          {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
          <span className="sr-only">Toggle Chat</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-80 md:w-96 rounded-lg shadow-2xl p-0 border-none bg-white"
        sideOffset={16}
      >
        <div className="flex flex-col h-[500px]">
          <header className="bg-primary text-primary-foreground p-4 rounded-t-lg flex items-center gap-3">
            <Logo dark />
            <div>
              <h3 className="font-semibold text-lg">Chat with us</h3>
              <p className="text-sm text-primary-foreground/80">We'll reply as soon as we can.</p>
            </div>
          </header>
          <ScrollArea className="flex-1 bg-white p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-end gap-2',
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.sender === 'agent' && (
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                      <AvatarFallback>M</AvatarFallback>
                    </Avatar>
                  )}
                  <p
                    className={cn(
                      'max-w-[75%] rounded-lg px-3 py-2 text-sm',
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {message.text}
                  </p>
                </div>
              ))}
              {isTyping && (
                 <div className="flex items-end gap-2 justify-start">
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground"><AvatarFallback>M</AvatarFallback></Avatar>
                    <div className="bg-muted text-muted-foreground rounded-lg px-3 py-2">
                        <Loader2 className="h-4 w-4 animate-spin"/>
                    </div>
                 </div>
              )}
            </div>
          </ScrollArea>
          <footer className="bg-white border-t p-4 rounded-b-lg">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                autoComplete="off"
                className="bg-muted"
              />
              <Button type="submit" size="icon" disabled={isTyping}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </footer>
        </div>
      </PopoverContent>
    </Popover>
  );
}
