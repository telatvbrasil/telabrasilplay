
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSettings } from '../hooks/useSettings';
import { TigerIcon } from './icons/TigerIcon';
import { UserIcon } from './icons/UserIcon';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-brand-dark bg-opacity-80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-brand-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            {settings.siteLogoUrl ? (
              <img src={settings.siteLogoUrl} alt="Site Logo" className="h-12 w-auto object-contain" />
            ) : (
              <>
                <TigerIcon className="h-10 w-10 text-brand-accent" />
                <span className="text-2xl font-bold text-white tracking-wider">
                  Fortune<span className="text-brand-accent">Play</span>
                </span>
              </>
            )}
          </Link>
          <div className="flex items-center space-x-2 sm:space-x-4">
            {user ? (
              <>
                <div className="flex items-center space-x-2">
                   <UserIcon className="h-6 w-6 text-gray-400" />
                   <span className="text-gray-200 hidden sm:block">Bem-vindo, {user.username}</span>
                </div>
                {user.role === 'admin' && (
                    <Link to="/admin" className="px-2 sm:px-4 py-2 text-sm font-medium text-white bg-brand-light-purple hover:bg-brand-purple rounded-md transition-colors">
                        Admin
                    </Link>
                )}
                 {user.role === 'player' && (
                    <Link to="/dashboard" className="px-2 sm:px-4 py-2 text-sm font-medium text-white bg-brand-light-purple hover:bg-brand-purple rounded-md transition-colors">
                        Painel
                    </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="px-2 sm:px-4 py-2 text-sm font-medium text-black bg-brand-accent hover:bg-brand-accent-hover rounded-md transition-colors"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-2 sm:px-4 py-2 text-sm font-medium text-white bg-transparent border border-brand-accent rounded-md hover:bg-brand-accent hover:text-black transition-colors"
                >
                  Entrar
                </Link>
                <Link
                  to="/register"
                  className="px-2 sm:px-4 py-2 text-sm font-medium text-black bg-brand-accent hover:bg-brand-accent-hover rounded-md transition-colors hidden sm:block"
                >
                  Assine
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;