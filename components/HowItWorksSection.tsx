
import React from 'react';
import { useSettings } from '../hooks/useSettings';

const HowItWorksSection: React.FC = () => {
  const { settings } = useSettings();
  const { deviceImageUrl, logoUrl, text } = settings.howItWorks;

  return (
    <div className="bg-brand-light-purple/50 p-8 rounded-lg shadow-lg mt-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Left Column: Image */}
        <div className="md:w-1/3 flex justify-center">
          {deviceImageUrl ? (
             <img 
                src={deviceImageUrl} 
                alt="Dispositivos compatíveis" 
                className="max-w-xs md:max-w-sm w-full h-auto object-contain filter drop-shadow-lg"
             />
          ) : (
            <div className="w-full h-64 bg-brand-purple/50 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Nenhuma imagem definida</p>
            </div>
          )}
        </div>
        
        {/* Right Column: Content */}
        <div className="md:w-2/3 text-center md:text-left">
          {logoUrl && (
            <img 
                src={logoUrl} 
                alt="Logo Telabrasil IPTV" 
                className="h-16 mx-auto md:mx-0 mb-6 object-contain"
            />
          )}
          <p className="text-lg lg:text-xl text-gray-200 leading-relaxed">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksSection;
