
import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../hooks/useSettings';

const IptvPlayerSection: React.FC = () => {
  const { settings } = useSettings();
  const { playerSectionBackgroundUrl } = settings.iptv;

  const backgroundStyle = playerSectionBackgroundUrl ? { backgroundImage: `url(${playerSectionBackgroundUrl})` } : {};

  return (
    <div
      className="relative bg-gradient-to-r from-brand-purple to-brand-light-purple py-16 bg-cover bg-center"
      style={backgroundStyle}
    >
      {playerSectionBackgroundUrl && <div className="absolute inset-0 bg-brand-dark/70"></div>}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Assine já nosso Telabrasil Play
        </h2>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Clientes Telabrasil têm acesso ao nosso player de IPTV moderno e rápido, diretamente no navegador. Faça login e comece a assistir agora mesmo!
        </p>
        <div className="mt-8">
          <Link
            to="/iptv-login"
            className="inline-block py-3 px-8 bg-brand-accent text-black font-bold rounded-lg shadow-lg hover:bg-brand-accent-hover transform hover:scale-105 transition-all"
          >
            Acessar Plataforma
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IptvPlayerSection;
