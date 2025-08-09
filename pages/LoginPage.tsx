
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSettings } from '../hooks/useSettings';
import { useUserList } from '../hooks/useUserList';
import { UserIcon } from '../components/icons/UserIcon';
import { LockIcon } from '../components/icons/LockIcon';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { settings } = useSettings();
  const { users } = useUserList();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. Check for admin login
    if (username.toLowerCase() === 'admin' && password === settings.adminPassword) {
      login({ username: 'admin', role: 'admin' });
      navigate('/admin');
      return;
    }

    // 2. Check against the user list by username or email
    const loginIdentifier = username.toLowerCase();
    const foundUser = users.find(u => 
        (u.username.toLowerCase() === loginIdentifier || u.email.toLowerCase() === loginIdentifier) 
        && u.password === password
    );

    if(foundUser) {
      login({ username: foundUser.username, role: foundUser.role });
      navigate('/dashboard');
      return;
    }

    // 3. If no user found
    setError('Usuário ou senha inválidos.');
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-160px)] bg-brand-dark p-4">
      <div className="w-full max-w-md mx-auto bg-brand-purple rounded-2xl shadow-lg shadow-brand-accent/10 p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-2">Bem-vindo de Volta</h2>
        <p className="text-center text-gray-400 mb-8">Faça login para continuar sua aventura</p>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="text-sm font-medium text-gray-300 sr-only">Usuário ou E-mail</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <UserIcon className="h-5 w-5 text-gray-500" />
              </span>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Usuário ou E-mail"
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
                placeholder="Senha"
                className="w-full pl-10 pr-4 py-3 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                required
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <div className="flex items-center justify-between">
            <a href="#" className="text-sm text-brand-accent hover:underline">Esqueceu a senha?</a>
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-brand-accent hover:bg-brand-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-accent transition-colors"
            >
              Entrar
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-gray-400">
          Não tem uma conta?{' '}
          <Link to="/register" className="font-medium text-brand-accent hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
