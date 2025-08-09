
import React, { useMemo } from 'react';
import { useMedia } from '../hooks/useMedia';
import { mediaCategories, MediaItem } from '../context/MediaContext';
import MediaCarousel from '../components/MediaCarousel';
import { useIptvAuth } from '../hooks/useIptvAuth';
import type { ContinueWatchingItem } from '../context/IptvUserContext';
import HeroCarousel from '../components/HeroCarousel';
import WatchOnTvSection from '../components/WatchOnTvSection';


const BrowsePage: React.FC = () => {
    const { mediaItems, getMediaItemById } = useMedia();
    const { currentUser } = useIptvAuth();

    const featuredList = useMemo(() => {
        return mediaItems.filter(item => item.isFeatured);
    }, [mediaItems]);

    const continueWatchingList = useMemo(() => {
        if (!currentUser?.continueWatching) return [];
        
        return currentUser.continueWatching
            .map(progressItem => {
                const mediaItem = getMediaItemById(progressItem.mediaId);
                if (!mediaItem) return null;
                return { ...mediaItem, ...progressItem };
            })
            .filter(Boolean) as (MediaItem & ContinueWatchingItem)[];
    }, [currentUser, getMediaItemById]);

    const lastWatchedList = useMemo(() => {
        if(!currentUser?.watchHistory) return [];
        return currentUser.watchHistory
            .map(historyItem => getMediaItemById(historyItem.mediaId))
            .filter(Boolean) as MediaItem[];
    }, [currentUser, getMediaItemById]);

    const favoritesList = useMemo(() => {
        if (!currentUser?.favorites) return [];
        return currentUser.favorites
            .map(mediaId => getMediaItemById(mediaId))
            .filter(Boolean) as MediaItem[];
    }, [currentUser, getMediaItemById]);


    const categorizedMedia = useMemo(() => {
        const categoriesMap: { [key in typeof mediaCategories[number]]?: MediaItem[] } = {};
        for (const category of mediaCategories) {
            categoriesMap[category] = mediaItems.filter(item => item.category === category);
        }
        return categoriesMap;
    }, [mediaItems]);

    return (
        <div className="bg-brand-dark min-h-full overflow-y-auto">
            {/* Hero Section */}
            {featuredList.length > 0 && (
                <HeroCarousel items={featuredList} />
            )}

            {/* Carousels Section */}
            <div className="py-8 space-y-12">
                {/* The "Destaques" carousel is removed as it's now handled by the HeroCarousel */}

                {continueWatchingList.length > 0 && (
                     <MediaCarousel 
                        title="Continue Assistindo"
                        items={continueWatchingList}
                     />
                )}

                 {lastWatchedList.length > 0 && (
                     <MediaCarousel 
                        title="Assistidos Recentemente"
                        items={lastWatchedList}
                     />
                )}

                {mediaCategories.map(category => {
                    const items = categorizedMedia[category];
                    if (!items || items.length === 0) return null;
                    
                    return <MediaCarousel key={category} title={category} items={items} />;
                })}

                {favoritesList.length > 0 && (
                    <MediaCarousel
                        title="Favoritos"
                        items={favoritesList}
                    />
                )}
            </div>

            <WatchOnTvSection />
        </div>
    );
};

export default BrowsePage;
