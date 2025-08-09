
import React from 'react';
import { useSettings } from '../hooks/useSettings';

const WhatsAppIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.456l-6.354 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 4.315 1.731 6.086l.06.105-1.03 3.777 3.847-1.002.122.072z"/>
    </svg>
);

const WatchOnTvSection: React.FC = () => {
    const { settings } = useSettings();
    const { watchOnTvImageUrl, watchOnTvHeadline, watchOnTvSubheadline } = settings.iptv;
    const { number, message } = settings.whatsapp;

    const whatsappUrl = number ? `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}` : '#';

    // Don't render if the headline is empty, assuming it's disabled.
    if (!watchOnTvHeadline) {
        return null;
    }

    return (
        <div className="container mx-auto px-4 md:px-8 py-12">
            <div className="bg-brand-purple/50 rounded-lg shadow-lg overflow-hidden">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Left Column: Image */}
                    <div className="md:w-1/3 flex justify-center p-8 md:p-0">
                        {watchOnTvImageUrl ? (
                            <img 
                                src={watchOnTvImageUrl} 
                                alt="Assista na TV" 
                                className="max-w-xs md:max-w-sm w-full h-auto object-contain filter drop-shadow-lg"
                            />
                        ) : (
                            <div className="w-full h-64 bg-brand-purple/50 rounded-lg flex items-center justify-center">
                                <p className="text-gray-400">Nenhuma imagem definida</p>
                            </div>
                        )}
                    </div>
                    
                    {/* Right Column: Content */}
                    <div className="md:w-2/3 text-center md:text-left p-8">
                        <h2 className="text-3xl font-bold text-white mb-4">{watchOnTvHeadline}</h2>
                        <p className="text-lg text-gray-300 leading-relaxed mb-6">
                            {watchOnTvSubheadline}
                        </p>
                        {number && (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 py-3 px-6 bg-green-500 text-white font-bold rounded-lg shadow-lg hover:bg-green-600 transform hover:scale-105 transition-all"
                            >
                                <WhatsAppIcon />
                                <span>Solicitar Acesso</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WatchOnTvSection;
