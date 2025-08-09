
import React, { useState, useEffect } from 'react';
import TVPlayer from '../components/TVPlayer';
import ProgramGrid from '../components/ProgramGrid';
import HowItWorksSection from '../components/HowItWorksSection';
import NewsSection from '../components/NewsSection';
import PlansSection from '../components/PlansSection';
import IptvPlayerSection from '../components/IptvPlayerSection';
import CustomSectionRenderer from '../components/CustomSectionRenderer';
import { useChannel } from '../hooks/useChannel';
import type { Channel } from '../context/ChannelContext';
import { useSettings } from '../hooks/useSettings';

const HomePage: React.FC = () => {
  const { channels } = useChannel();
  const { settings } = useSettings();
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  
  // On initial load, select the first channel that has a valid URL.
  useEffect(() => {
    const firstPlayableChannel = channels.find(c => c.url);
    if (firstPlayableChannel) {
      setSelectedChannel(firstPlayableChannel);
    } else {
      setSelectedChannel(channels.length > 0 ? channels[0] : null);
    }
  }, [channels]);

  return (
    <div className="bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {settings.homePage.headline}
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-300">
              {settings.homePage.subheadline}
            </p>
        </div>
        
        {/* --- Live TV Section --- */}
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">TV ao Vivo</h2>
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Player */}
                <div className="lg:w-3/4 aspect-video">
                  <TVPlayer
                    src={selectedChannel?.url || ''}
                    logoUrl={selectedChannel?.logoUrl}
                    logoPosition={selectedChannel?.logoPosition}
                  />
                </div>
                {/* Channel List */}
                <div className="lg:w-1/4">
                  <div className="bg-brand-light-purple rounded-lg p-4 h-full shadow-lg">
                      <h3 className="text-xl font-semibold text-white mb-4">Canais</h3>
                      <ul className="space-y-2">
                      {channels.map((channel) => (
                          <li key={channel.id}>
                          <button
                              onClick={() => setSelectedChannel(channel)}
                              disabled={!channel.url}
                              className={`w-full text-center px-4 py-3 rounded-md transition-colors text-white font-medium
                              ${selectedChannel?.id === channel.id && channel.url ? 'bg-brand-accent text-black ring-2 ring-white' : 'bg-brand-purple/80 hover:bg-brand-purple'}
                              ${!channel.url ? 'opacity-50 cursor-not-allowed' : ''}
                              `}
                          >
                            {channel.name}
                          </button>
                          </li>
                      ))}
                      </ul>
                  </div>
                </div>
            </div>
        </div>

        {/* --- Schedule Section --- */}
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">Programação</h2>
            <ProgramGrid />
        </div>

        {/* --- How It Works Section --- */}
        <HowItWorksSection />
      
        {/* --- Custom Content Section --- */}
        <CustomSectionRenderer />

      </div>
      
      {/* --- News Section --- */}
      <NewsSection />
      
      {/* --- IPTV Player Section --- */}
      <IptvPlayerSection />

      {/* --- Plans Section --- */}
      <PlansSection />

    </div>
  );
};

export default HomePage;
