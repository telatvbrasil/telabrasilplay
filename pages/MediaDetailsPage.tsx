
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useMedia } from '../hooks/useMedia';
import { ArrowLeftIcon } from '../components/icons/ArrowLeftIcon';
import { PlayIcon } from '../components/icons/PlayIcon';
import { useIptvAuth } from '../hooks/useIptvAuth';
import { useIptvUser } from '../hooks/useIptvUser';
import { StarIcon } from '../components/icons/StarIcon';

const isExternalRedirectUrl = (url?: string): boolean => {
    if (!url) return false;
    // Matches Microsoft Stream or OneDrive URLs (including 1drv.ms)
    const streamRegex = /(?:https?:\/\/)?web\.microsoftstream\.com\//;
    const oneDriveRegex = /(?:https?:\/\/)?(?:www\.)?(1drv\.ms|onedrive\.live\.com)/i;
    return streamRegex.test(url) || oneDriveRegex.test(url);
};

const MediaDetailsPage: React.FC = () => {
    const { mediaId } = useParams<{ mediaId: string }>();
    const navigate = useNavigate();
    const { getMediaItemById } = useMedia();
    const { currentUser } = useIptvAuth();
    const { toggleFavorite } = useIptvUser();
    const [activeSeasonIndex, setActiveSeasonIndex] = useState(0);

    const mediaItem = mediaId ? getMediaItemById(mediaId) : undefined;

    if (!mediaItem) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-xl text-gray-400">Conteúdo não encontrado.</p>
            </div>
        );
    }
    
    const isSeries = mediaItem.category === 'Séries' || mediaItem.category === 'Novelas';
    const isFavorite = currentUser?.favorites?.includes(mediaItem.id);

    const handleToggleFavorite = () => {
        if (currentUser && mediaItem) {
            toggleFavorite(currentUser.id, mediaItem.id);
        }
    };

    return (
        <div className="bg-brand-dark min-h-[calc(100vh-80px)] text-white">
            <div className="relative h-[50vh] md:h-[60vh]">
                <img 
                    src={mediaItem.heroImageUrl} 
                    alt={mediaItem.title} 
                    className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
                <button onClick={() => navigate('/browse')} className="absolute top-24 left-4 md:left-8 p-2 bg-black/50 rounded-full hover:bg-black/80 transition-colors z-10">
                    <ArrowLeftIcon className="h-6 w-6" />
                </button>
                <div className="absolute bottom-0 left-0 p-4 md:p-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white drop-shadow-lg">{mediaItem.title}</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-4 md:items-start md:justify-between mb-8">
                    <p className="text-gray-300 max-w-3xl">{mediaItem.description}</p>
                    <button 
                        onClick={handleToggleFavorite} 
                        className={`flex items-center gap-2 py-2 px-4 rounded-lg transition-colors border flex-shrink-0 ${isFavorite ? 'bg-brand-accent border-brand-accent text-black' : 'bg-transparent border-gray-500 text-gray-300 hover:bg-white/10'}`}
                    >
                        <StarIcon className="h-5 w-5" />
                        <span>{isFavorite ? 'Favoritado' : 'Adicionar aos Favoritos'}</span>
                    </button>
                </div>
                
                {isSeries && mediaItem.seasons ? (
                    <>
                        {mediaItem.seasons.length > 1 && (
                             <div className="mb-6 border-b border-brand-purple/50">
                                {mediaItem.seasons.map((season, index) => (
                                    <button 
                                        key={season.id}
                                        onClick={() => setActiveSeasonIndex(index)}
                                        className={`px-4 py-3 font-medium text-sm sm:text-base transition-colors duration-200 focus:outline-none ${activeSeasonIndex === index ? 'border-b-2 border-brand-accent text-brand-accent' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        {season.title}
                                    </button>
                                ))}
                            </div>
                        )}
                       
                        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {mediaItem.seasons[activeSeasonIndex].episodes.map((episode, episodeIndex) => {
                                const commonClasses = "block p-4 bg-brand-purple hover:bg-brand-light-purple rounded-lg transition-colors group";
                                const content = (
                                    <div className="flex items-center justify-between">
                                        <span className="font-semibold">{episode.title}</span>
                                        <PlayIcon className="h-6 w-6 text-gray-400 group-hover:text-brand-accent transition-colors"/>
                                    </div>
                                );

                                if (isExternalRedirectUrl(episode.videoUrl)) {
                                    return (
                                        <li key={episode.id}>
                                            <a href={episode.videoUrl} target="_blank" rel="noopener noreferrer" className={commonClasses}>
                                                {content}
                                            </a>
                                        </li>
                                    );
                                }
                                
                                return (
                                    <li key={episode.id}>
                                        <Link 
                                            to={`/play/${mediaItem.id}/${activeSeasonIndex}/${episodeIndex}`}
                                            className={commonClasses}
                                        >
                                           {content}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                ) : (
                    <div>
                        {(() => {
                            const commonClasses = "inline-flex items-center gap-2 py-3 px-8 bg-brand-accent text-black font-bold rounded-lg shadow-lg hover:bg-brand-accent-hover transform hover:scale-105 transition-all";
                            const content = (
                                <>
                                    <PlayIcon className="h-6 w-6" />
                                    <span>Assistir Filme</span>
                                </>
                            );

                            if (isExternalRedirectUrl(mediaItem.movieVideoUrl)) {
                                return (
                                    <a href={mediaItem.movieVideoUrl} target="_blank" rel="noopener noreferrer" className={commonClasses}>
                                        {content}
                                    </a>
                                );
                            }

                            return (
                                <Link to={`/play/${mediaItem.id}`} className={commonClasses}>
                                    {content}
                                </Link>
                            );
                        })()}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MediaDetailsPage;
