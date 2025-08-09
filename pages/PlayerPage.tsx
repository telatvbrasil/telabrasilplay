
import React, { useMemo, useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMedia } from '../hooks/useMedia';
import VideoPlayer from '../components/VideoPlayer';
import { ArrowLeftIcon } from '../components/icons/ArrowLeftIcon';
import { useIptvAuth } from '../hooks/useIptvAuth';
import { useIptvUser } from '../hooks/useIptvUser';


const PlayerPage: React.FC = () => {
    const { mediaId, seasonIndex, episodeIndex } = useParams();
    const navigate = useNavigate();
    const { getMediaItemById } = useMedia();
    const { currentUser } = useIptvAuth();
    const { updateContinueWatching, removeFromContinueWatching, addToWatchHistory } = useIptvUser();
    const [showRotationMessage, setShowRotationMessage] = useState(false);

    useEffect(() => {
        const lockOrientation = async () => {
            if (!window.screen.orientation || typeof (window.screen.orientation as any).lock !== 'function') {
                setShowRotationMessage(true);
                return;
            }
            try {
                await (screen.orientation as any).lock('landscape');
            } catch (err) {
                console.warn("Falha ao bloquear a orientação da tela:", err);
                setShowRotationMessage(true);
            }
        };

        const unlockOrientation = () => {
            if (window.screen.orientation && typeof (window.screen.orientation as any).unlock === 'function') {
                try {
                    (screen.orientation as any).unlock();
                } catch (err) {
                    console.warn("Falha ao desbloquear a orientação.", err);
                }
            }
        };

        // Check for mobile-like screen width, not just on component mount but also on resize.
        const handleOrientation = () => {
            if (window.innerWidth < 1024) { // Use a breakpoint consistent with md/lg
                lockOrientation();
            } else {
                unlockOrientation(); // Unlock on larger screens
            }
        };
        
        handleOrientation();
        window.addEventListener('resize', handleOrientation);

        return () => {
            window.removeEventListener('resize', handleOrientation);
            unlockOrientation();
        };
    }, []);

    const mediaItem = mediaId ? getMediaItemById(mediaId) : undefined;
    
    let videoUrl = '';
    let title = '';

    const sIndex = useMemo(() => seasonIndex ? parseInt(seasonIndex, 10) : undefined, [seasonIndex]);
    const eIndex = useMemo(() => episodeIndex ? parseInt(episodeIndex, 10) : undefined, [episodeIndex]);

    if (mediaItem) {
        if (mediaItem.category === 'Filmes' && mediaItem.movieVideoUrl) {
            videoUrl = mediaItem.movieVideoUrl;
            title = mediaItem.title;
        } else if (mediaItem.seasons && sIndex !== undefined && eIndex !== undefined) {
            const episode = mediaItem.seasons[sIndex]?.episodes[eIndex];
            if (episode) {
                videoUrl = episode.videoUrl;
                title = `${mediaItem.title} - ${episode.title}`;
            }
        }
    }

    const startTime = useMemo(() => {
        if (!currentUser?.continueWatching || !mediaId) return 0;

        const progressItem = currentUser.continueWatching.find(item => 
            item.mediaId === mediaId &&
            item.seasonIndex === sIndex &&
            item.episodeIndex === eIndex
        );
        return progressItem ? progressItem.progress : 0;
    }, [currentUser, mediaId, sIndex, eIndex]);


    const handleProgressUpdate = useCallback(({ currentTime, duration }: { currentTime: number; duration: number }) => {
        if (!currentUser || !mediaId || isNaN(duration) || duration === 0) return;

        // If progress is over 95%, consider it watched and remove from continue watching
        if (currentTime / duration > 0.95) {
            removeFromContinueWatching(currentUser.id, mediaId, sIndex, eIndex);
        } else {
            updateContinueWatching(currentUser.id, {
                mediaId,
                seasonIndex: sIndex,
                episodeIndex: eIndex,
                progress: currentTime,
                duration: duration,
                updatedAt: new Date().toISOString()
            });
        }
    }, [currentUser, mediaId, sIndex, eIndex, updateContinueWatching, removeFromContinueWatching]);

    const handleEnded = useCallback(() => {
        if (!currentUser || !mediaId) return;

        // Add to permanent watch history
        addToWatchHistory(currentUser.id, mediaId);
        // Remove from "continue watching"
        removeFromContinueWatching(currentUser.id, mediaId, sIndex, eIndex);

    }, [currentUser, mediaId, sIndex, eIndex, addToWatchHistory, removeFromContinueWatching]);


    if (!videoUrl) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
                <p className="text-xl text-red-500">Erro: Vídeo não encontrado.</p>
                <button onClick={() => navigate(-1)} className="mt-4 py-2 px-4 bg-brand-purple rounded-lg">
                    Voltar
                </button>
            </div>
        );
    }
    
    return (
        <div className="relative h-screen sm:h-[calc(100vh-80px)] bg-black">
            {showRotationMessage && (
                <div className="absolute inset-0 z-50 bg-black/90 flex-col items-center justify-center text-white text-center p-4 lg:hidden" style={{ display: 'flex' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072" />
                    </svg>
                    <p className="text-xl font-bold">Para uma melhor experiência, por favor, gire seu dispositivo para o modo paisagem.</p>
                </div>
            )}
            <header className="absolute top-0 left-0 right-0 p-4 z-20 bg-gradient-to-b from-black/70 to-transparent">
                 <button 
                    onClick={() => navigate(`/media/${mediaId}`)}
                    className="flex items-center gap-2 text-white opacity-80 hover:opacity-100 transition-opacity"
                >
                    <ArrowLeftIcon className="h-6 w-6" />
                    <span className="font-semibold">{title}</span>
                </button>
            </header>
            <VideoPlayer 
              src={videoUrl} 
              startTime={startTime} 
              onProgress={handleProgressUpdate} 
              onEnded={handleEnded} 
            />
        </div>
    );
};

export default PlayerPage;
