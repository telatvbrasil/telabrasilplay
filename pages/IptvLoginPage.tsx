
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIptvAuth } from '../hooks/useIptvAuth';
import { useSettings } from '../hooks/useSettings';
import { UserIcon } from '../components/icons/UserIcon';
import { LockIcon } from '../components/icons/LockIcon';

const IptvLoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useIptvAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = login(username, password);

    if (success) {
      navigate('/browse');
    } else {
      setError('Usuário, senha ou assinatura inválida.');
    }
  };

  const { loginBackgroundUrl, loginLogoUrl } = settings.iptv;

  return (
    <div 
        className="flex items-center justify-center min-h-[calc(100vh-80px)] bg-brand-dark p-4 bg-cover bg-center"
        style={{ backgroundImage: loginBackgroundUrl ? `url(${loginBackgroundUrl})` : 'none' }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="relative w-full max-w-md mx-auto bg-brand-purple/80 backdrop-blur-lg rounded-2xl shadow-lg shadow-brand-accent/20 p-8">
        <div className="flex justify-center mb-8">
            {loginLogoUrl ? (
                <img src={loginLogoUrl} alt="IPTV Logo" className="h-16 w-auto object-contain" />
            ) : (
                <h2 className="text-3xl font-bold text-center text-white">Telabrasil IPTV</h2>
            )}
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="text-sm font-medium text-gray-300 sr-only">Usuário</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <UserIcon className="h-5 w-5 text-gray-500" />
              </span>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Usuário (ex: cliente)"
                className="w-full pl-10 pr-4 py-3 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-300 sr-only">Senha</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <LockIcon className="h-5 w-5 text-gray-500" />
              </span>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha (ex: 123)"
                className="w-full pl-10 pr-4 py-3 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                required
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-brand-accent hover:bg-brand-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-accent transition-colors"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IptvLoginPage;
