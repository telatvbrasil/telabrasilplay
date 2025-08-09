
import React, { useRef } from 'react';
import { MediaItem } from '../context/MediaContext';
import { ContinueWatchingItem } from '../context/IptvUserContext';
import MediaCard from './MediaCard';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface MediaCarouselProps {
    title: string;
    items: (MediaItem & Partial<ContinueWatchingItem>)[];
}

const MediaCarousel: React.FC<MediaCarouselProps> = ({ title, items }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' 
                ? scrollLeft - clientWidth * 0.8
                : scrollLeft + clientWidth * 0.8;
            
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };
    
    return (
        <div className="group relative">
            <h2 className="text-2xl font-bold text-white mb-4 px-4 md:px-8">{title}</h2>
            <div 
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto pb-4 px-4 md:px-8 scrollbar-hide"
            >
                {items.map(item => (
                    <MediaCard key={`${item.id}-${item.seasonIndex ?? ''}-${item.episodeIndex ?? ''}`} item={item} />
                ))}
            </div>
            <button 
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronLeftIcon className="h-8 w-8 text-white"/>
            </button>
             <button 
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronRightIcon className="h-8 w-8 text-white"/>
            </button>
        </div>
    );
};

export default MediaCarousel;
