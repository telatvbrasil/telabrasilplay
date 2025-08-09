
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSettings } from '../hooks/useSettings';
import { TigerIcon } from './icons/TigerIcon';

const Footer: React.FC = () => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const { companyName, address, cnpj, email, phones, socials, copyrightText } = settings.footer;

  return (
    <footer className="bg-brand-dark border-t border-brand-purple">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Column 1: Brand and Info */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-3 mb-4">
              {settings.siteLogoUrl ? (
                 <img src={settings.siteLogoUrl} alt="Site Logo" className="h-10 w-auto object-contain" />
              ) : (
                 <TigerIcon className="h-8 w-8 text-brand-accent" />
              )}
              <span className="text-xl font-bold text-white">
                {companyName || 'FortunePlay'}
              </span>
            </div>
            <div className="text-gray-400 text-sm space-y-1">
              {address && <p>{address}</p>}
              {cnpj && <p>CNPJ: {cnpj}</p>}
            </div>
          </div>

          {/* Column 2: Contact */}
          <div className="text-gray-400 text-sm">
             <h3 className="font-bold text-white mb-3 uppercase tracking-wider">Contato</h3>
             <div className="space-y-1">
                {email && <p><a href={`mailto:${email}`} className="hover:text-brand-accent">{email}</a></p>}
                {phones && <p>{phones}</p>}
             </div>
          </div>
          
          {/* Column 3: Social */}
          <div>
            <h3 className="font-bold text-white mb-3 uppercase tracking-wider">Redes Sociais</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {socials?.facebook && <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-accent transition-colors">Facebook</a>}
              {socials?.twitter && <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-accent transition-colors">Twitter</a>}
              {socials?.instagram && <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-accent transition-colors">Instagram</a>}
            </div>
          </div>

        </div>
        <div className="text-center text-gray-500 text-xs border-t border-brand-purple/50 mt-8 pt-6">
          <p>{copyrightText || `© ${new Date().getFullYear()} FortunePlay. All Rights Reserved.`}</p>
          <p className="mt-1">This is a demo application. Not for real use.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;