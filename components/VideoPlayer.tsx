
import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

interface VideoPlayerProps {
    src: string;
    startTime?: number;
    onProgress?: (data: { currentTime: number; duration: number }) => void;
    onEnded?: () => void;
}

type PlayerType = 'youtube' | 'vimeo' | 'hls' | 'native' | 'onedrive' | 'stream';

interface PlayerInfo {
    type: PlayerType;
    url: string;
}

/**
 * Analyzes a video source URL and returns the player type and a standardized embed URL.
 * @param src The source URL of the video.
 * @returns An object containing the player type and the URL to be used.
 */
function getPlayerInfo(src: string): PlayerInfo {
    if (!src) return { type: 'native', url: '' };

    // YouTube: handles watch, embed, short (youtu.be), and channel video links.
    const youtubeRegex = /(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=)?([\w-]{11})(?:\S+)?/;
    const youtubeMatch = src.match(youtubeRegex);
    if (youtubeMatch && youtubeMatch[1]) {
        return { type: 'youtube', url: `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&rel=0` };
    }

    // Vimeo: handles vimeo.com/ID and player.vimeo.com/video/ID links.
    const vimeoRegex = /(?:https?:\/\/)?(?:www\.)?(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)/;
    const vimeoMatch = src.match(vimeoRegex);
    if (vimeoMatch && vimeoMatch[1]) {
        return { type: 'vimeo', url: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&title=0&byline=0&portrait=0` };
    }
    
    // Microsoft Stream: handles /video/ and /embed/video/ links
    const streamRegex = /(?:https?:\/\/)?web\.microsoftstream\.com\/(?:video|embed\/video)\/([a-fA-F0-9\-]+)/;
    const streamMatch = src.match(streamRegex);
    if (streamMatch && streamMatch[1]) {
        return { type: 'stream', url: `https://web.microsoftstream.com/embed/video/${streamMatch[1]}?autoplay=1&showinfo=0` };
    }

    // OneDrive: handles 1drv.ms and onedrive.live.com links.
    const oneDriveRegex = /(?:https?:\/\/)?(?:www\.)?(1drv\.ms|onedrive\.live\.com)/i;
    if (oneDriveRegex.test(src)) {
        let embedUrl = src;
        // If it's not already an embed link, try to convert it.
        if (!embedUrl.includes('/embed')) {
            // Replace common view paths with embed path. This is a heuristic.
            embedUrl = embedUrl.replace('/v/', '/embed/').replace('/view.aspx', '/embed.aspx');
        }
        
        // Ensure autoplay=1 is present, adding it if not.
        if (!embedUrl.includes('autoplay=')) {
           embedUrl += (embedUrl.includes('?') ? '&' : '?') + 'autoplay=1';
        }

        // Remove width and height params to allow responsive iframe
        embedUrl = embedUrl.replace(/[?&]width=\d+/i, '').replace(/[?&]height=\d+/i, '');
        
        return { type: 'onedrive', url: embedUrl };
    }

    // HLS (m3u8)
    if (src.toLowerCase().includes('.m3u8')) {
        return { type: 'hls', url: src };
    }

    // Native HTML5 video (mp4, webm, ogg, etc.)
    return { type: 'native', url: src };
}


const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, startTime, onProgress, onEnded }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasError, setHasError] = useState(false);
    const lastProgressUpdateTime = useRef(0);

    const playerInfo = getPlayerInfo(src);

    useEffect(() => {
        if (['youtube', 'vimeo', 'onedrive', 'stream'].includes(playerInfo.type) || !videoRef.current) return;
        
        setHasError(false);

        const video = videoRef.current;
        let hls: Hls | null = null;
        
        const attemptPlay = () => {
             video.play().catch(e => console.warn("A reprodução automática foi impedida pelo navegador.", e));
        }

        const handleTimeUpdate = () => {
            if (!onProgress || !videoRef.current) return;
            const now = Date.now();
            if (now - lastProgressUpdateTime.current > 5000) { // Throttle updates to every 5 seconds
                lastProgressUpdateTime.current = now;
                const { currentTime, duration } = videoRef.current;
                if (!isNaN(duration) && duration > 0) {
                    onProgress({ currentTime, duration });
                }
            }
        };

        const handleEnded = () => {
            if (onEnded) onEnded();
        };

        const handleLoadedMetadata = () => {
            if (startTime && videoRef.current) {
                videoRef.current.currentTime = startTime;
            }
            attemptPlay();
        };

        if (playerInfo.type === 'hls' && Hls.isSupported()) {
            hls = new Hls();
            hls.loadSource(playerInfo.url);
            hls.attachMedia(video);
            hls.on(Hls.Events.ERROR, (event, data) => {
                if (data.fatal) {
                    console.error("HLS.js fatal error:", data.details);
                    setHasError(true);
                }
            });
        } else if (playerInfo.type === 'native' || (playerInfo.type === 'hls' && !Hls.isSupported())) {
            video.src = playerInfo.url;
        }
        
        video.addEventListener('loadedmetadata', handleLoadedMetadata);
        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('ended', handleEnded);


        return () => {
            if (hls) {
                hls.destroy();
            }
            if(video) {
                video.removeEventListener('loadedmetadata', handleLoadedMetadata);
                video.removeEventListener('timeupdate', handleTimeUpdate);
                video.removeEventListener('ended', handleEnded);
            }
        };
    }, [playerInfo.type, playerInfo.url, startTime, onProgress, onEnded]);

    const handleNativeError = () => {
        if (videoRef.current && videoRef.current.error) {
            console.error("Native video element error:", videoRef.current.error);
            setHasError(true);
        }
    };

    if (['youtube', 'vimeo', 'onedrive', 'stream'].includes(playerInfo.type)) {
        const iframeTitleMap: { [key in PlayerType]?: string } = {
            youtube: 'Player de vídeo do YouTube',
            vimeo: 'Player de vídeo do Vimeo',
            onedrive: 'Player de vídeo do OneDrive',
            stream: 'Player de vídeo do Microsoft Stream'
        };
        const iframeTitle = iframeTitleMap[playerInfo.type];
        const iframeAllow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        return (
            <iframe
                className="w-full h-full"
                src={playerInfo.url}
                title={iframeTitle}
                frameBorder="0"
                allow={iframeAllow}
                allowFullScreen
            ></iframe>
        );
    }
    
    if (hasError) {
        return (
            <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white p-4 text-center">
                <p className="text-xl text-red-500 mb-4 font-bold">Não foi possível carregar o vídeo.</p>
                <p className="text-gray-400 mb-6">O formato pode não ser suportado ou o link pode estar quebrado.</p>
                <a 
                    href={src} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors"
                >
                    Tentar abrir em nova aba
                </a>
            </div>
        );
    }

    if (playerInfo.type === 'native' || playerInfo.type === 'hls') {
        return <video ref={videoRef} onError={handleNativeError} className="w-full h-full" controls autoPlay playsInline />;
    }

    // Fallback for an unrecognized URL or empty src
    return (
         <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white p-4 text-center">
             <p className="text-xl text-red-500 mb-4 font-bold">Link de vídeo inválido ou não reconhecido.</p>
             <p className="text-gray-400 max-w-full truncate">{src}</p>
        </div>
    );
};

export default VideoPlayer;
