
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MediaItem } from '../context/MediaContext';
import { ContinueWatchingItem } from '../context/IptvUserContext';
import { PlayIcon } from './icons/PlayIcon';

interface MediaCardProps {
    item: MediaItem & Partial<ContinueWatchingItem>;
}

const MediaCard: React.FC<MediaCardProps> = ({ item }) => {
    const { progress, duration, seasonIndex, episodeIndex } = item;
    const progressPercent = (progress && duration) ? (progress / duration) * 100 : 0;

    const destinationUrl = useMemo(() => {
        // If it's a continue watching item, link directly to player
        if (progress) {
             if (item.category === 'Filmes') {
                return `/play/${item.id}`;
            }
            if ((item.category === 'Séries' || item.category === 'Novelas') && seasonIndex !== undefined && episodeIndex !== undefined) {
                return `/play/${item.id}/${seasonIndex}/${episodeIndex}`;
            }
        }
        // Otherwise, link to details page
        return `/media/${item.id}`;
    }, [item, progress, seasonIndex, episodeIndex]);


    return (
        <Link 
            to={destinationUrl}
            className="relative flex-shrink-0 w-48 h-72 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out snap-start group bg-brand-purple"
        >
            <img src={item.bannerImageUrl} alt={item.title} className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {item.ribbonText && (
                <div className="absolute top-2 -left-1 bg-brand-accent text-black text-xs font-bold uppercase tracking-wider px-3 py-1 shadow-md transform -rotate-3 group-hover:rotate-0 transition-transform">
                    {item.ribbonText}
                </div>
            )}
            
            <div className="absolute bottom-0 left-0 p-3 w-full flex flex-col items-center justify-end h-1/2">
                <div className="text-center transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                     <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white mb-2">
                        <PlayIcon className="h-6 w-6"/>
                     </button>
                    <h3 className="text-white font-bold text-sm truncate w-full">{item.title}</h3>
                </div>
            </div>

            {progressPercent > 0 && (
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gray-500/50">
                    <div className="h-full bg-brand-accent" style={{ width: `${progressPercent}%` }}></div>
                </div>
            )}
        </Link>
    );
};

export default MediaCard;
