
import React, { createContext, useState, ReactNode, useEffect } from 'react';

export type LogoPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface Channel {
  id: string;
  name: string;
  url: string;
  logoUrl: string;
  logoPosition: LogoPosition;
}

interface ChannelContextType {
  channels: Channel[];
  addChannel: (channel: Omit<Channel, 'id'>) => void;
  updateChannel: (channel: Channel) => void;
  deleteChannel: (channelId: string) => void;
}

export const ChannelContext = createContext<ChannelContextType | null>(null);

const defaultChannels: Channel[] = [
  { id: 'ch1', name: 'Test Stream (HLS)', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', logoUrl: 'https://i.imgur.com/g0nZqgD.png', logoPosition: 'top-right' },
  { id: 'ch2', name: 'Reviva TV', url: '', logoUrl: '', logoPosition: 'top-right' },
  { id: 'ch3', name: 'Multimix', url: '', logoUrl: '', logoPosition: 'top-right' },
  { id: 'ch4', name: 'Televiva', url: '', logoUrl: '', logoPosition: 'top-right' },
];

const STORAGE_KEY = 'fortune_play_channels';

interface ChannelProviderProps {
  children: ReactNode;
}

export const ChannelProvider: React.FC<ChannelProviderProps> = ({ children }) => {
  const [channels, setChannels] = useState<Channel[]>(() => {
    try {
      const storedChannels = localStorage.getItem(STORAGE_KEY);
      if (storedChannels) {
        const parsed = JSON.parse(storedChannels);
        if (Array.isArray(parsed)) {
            return parsed.map((item: any) => ({
                id: item.id || crypto.randomUUID(), // Add ID if missing
                name: item.name,
                url: item.url,
                logoUrl: item.logoUrl,
                logoPosition: item.logoPosition || 'top-right'
            }));
        }
      }
      return defaultChannels;
    } catch (error) {
      console.error("Failed to parse channels from localStorage", error);
      return defaultChannels;
    }
  });

  const saveToStorage = (updatedChannels: Channel[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedChannels));
    } catch (error) {
        console.error("Failed to save channels to localStorage", error);
    }
  };
  
  const addChannel = (channelData: Omit<Channel, 'id'>) => {
    const newChannel = { ...channelData, id: crypto.randomUUID() };
    const updatedChannels = [...channels, newChannel];
    setChannels(updatedChannels);
    saveToStorage(updatedChannels);
  };
  
  const updateChannel = (updatedChannel: Channel) => {
    const updatedChannels = channels.map(c => c.id === updatedChannel.id ? updatedChannel : c);
    setChannels(updatedChannels);
    saveToStorage(updatedChannels);
  };

  const deleteChannel = (channelId: string) => {
    const updatedChannels = channels.filter(c => c.id !== channelId);
    setChannels(updatedChannels);
    saveToStorage(updatedChannels);
  };

  return (
    <ChannelContext.Provider value={{ channels, addChannel, updateChannel, deleteChannel }}>
      {children}
    </ChannelContext.Provider>
  );
};
