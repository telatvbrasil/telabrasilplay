
import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { TigerIcon } from './icons/TigerIcon';
import type { LogoPosition } from '../context/ChannelContext';

interface TVPlayerProps {
  src: string;
  logoUrl?: string;
  logoPosition?: LogoPosition;
}

const TVPlayer: React.FC<TVPlayerProps> = ({ src, logoUrl, logoPosition }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    setIsError(false);
    
    const resetPlayer = () => {
        if (hls) {
            hls.destroy();
            hls = null;
        }
        if (video) {
            video.removeAttribute('src');
            video.load();
        }
    }

    if (!src) {
        resetPlayer();
        setIsLoading(false);
        return;
    }

    setIsLoading(true);

    const handlePlayAttempt = () => {
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.warn("Autoplay was prevented on HomePage:", error);
                // Muted autoplay should work, but if not, the user can use the controls.
            });
        }
    };
    
    // Listeners
    const onPlaying = () => setIsLoading(false);
    const onWaiting = () => setIsLoading(true);
    const onVideoError = () => {
        setIsError(true);
        setIsLoading(false);
    };
    const onCanPlay = () => {
        setIsLoading(false);
        handlePlayAttempt();
    };

    video.addEventListener('playing', onPlaying);
    video.addEventListener('waiting', onWaiting);
    video.addEventListener('error', onVideoError);
    video.addEventListener('canplay', onCanPlay);

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        handlePlayAttempt();
      });
      hls.on(Hls.Events.ERROR, function (event, data) {
        if (data.fatal) {
          console.error(`HLS.js fatal error - Type: ${data.type}, Details: ${data.details}`);
          setIsError(true);
          setIsLoading(false);
          switch (data.type) {
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            case Hls.ErrorTypes.NETWORK_ERROR:
              // Network errors are often temporary, can try reloading
              break;
            default:
              hls.destroy();
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // For Safari and other browsers that support HLS natively
      video.src = src;
    }

    return () => {
      resetPlayer();
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('waiting', onWaiting);
      video.removeEventListener('error', onVideoError);
      video.removeEventListener('canplay', onCanPlay);
    };
  }, [src]);

  const getPositionClasses = (position?: LogoPosition): string => {
    switch (position) {
        case 'top-left':
            return 'top-4 left-4';
        case 'top-right':
            return 'top-4 right-4';
        case 'bottom-left':
            return 'bottom-4 left-4';
        case 'bottom-right':
            return 'bottom-4 right-4';
        default:
            return 'top-4 right-4'; // Default position
    }
  };

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden shadow-lg shadow-brand-accent/20 flex items-center justify-center">
        {src ? (
            <>
                <video ref={videoRef} className="w-full h-full" controls autoPlay muted playsInline></video>
                {logoUrl && !isError && (
                    <img
                        src={logoUrl}
                        alt="Channel Logo"
                        className={`absolute ${getPositionClasses(logoPosition)} max-h-[15%] max-w-[25%] h-auto w-auto pointer-events-none transition-all duration-300 z-10`}
                    />
                )}
                 {isLoading && !isError && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center pointer-events-none">
                        <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-brand-accent"></div>
                    </div>
                )}
                {isError && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center p-4">
                        <p className="text-lg font-bold text-red-500">Não foi possível carregar o Stream</p>
                        <p className="text-gray-300 mt-1 text-sm">A fonte pode estar offline ou ser inválida.</p>
                    </div>
                )}
            </>
        ) : (
            <div className="text-center text-gray-400 p-4">
                <TigerIcon className="h-24 w-24 text-brand-accent mx-auto mb-4"/>
                <h3 className="text-2xl font-bold text-white">Selecione um Canal</h3>
                <p>Escolha um canal da lista para começar a assistir.</p>
            </div>
        )}
    </div>
  );
};

export default TVPlayer;
