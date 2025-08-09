
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserIcon } from '../components/icons/UserIcon';
import { LockIcon } from '../components/icons/LockIcon';
import { EmailIcon } from '../components/icons/EmailIcon';
import { useUserList } from '../hooks/useUserList';

const GoogleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 48 48" {...props}>
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.132,44,30.027,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
  </svg>
);


const RegisterPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const { addUser, users } = useUserList();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (password.length < 6) {
        setError('A senha deve ter pelo menos 6 caracteres.');
        return;
    }

    if(users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        setError('Este nome de usuário já está em uso.');
        return;
    }

    if(users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        setError('Este e-mail já está cadastrado.');
        return;
    }

    // Add user to the central list, which triggers the notification simulation
    addUser({
      username,
      email,
      password,
      role: 'player',
      planId: null,
      subscriptionEndDate: null
    });

    setRegistrationSuccess(true);
    setTimeout(() => {
        navigate('/login');
    }, 4000);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-160px)] bg-brand-dark p-4">
      <div className="w-full max-w-md mx-auto bg-brand-purple rounded-2xl shadow-lg shadow-brand-accent/10 p-8">
        
        {registrationSuccess ? (
            <div className="text-center">
                 <h2 className="text-3xl font-bold text-center text-white mb-2">Cadastro Realizado!</h2>
                 <p className="text-center text-gray-300 mb-4">Bem-vindo(a), {username}!</p>
                 <p className="text-green-400 bg-green-500/20 p-3 rounded-lg">
                    Um e-mail de confirmação foi enviado para <span className="font-bold">{email}</span>. (Esta é uma simulação).
                 </p>
                 <p className="mt-4 text-sm text-gray-400">Você será redirecionado para a página de login em breve...</p>
            </div>
        ) : (
            <>
                <h2 className="text-3xl font-bold text-center text-white mb-2">Criar Conta</h2>
                <p className="text-center text-gray-400 mb-8">Crie sua conta e comece a assistir</p>
                
                <form onSubmit={handleRegister} className="space-y-6">
                <div>
                    <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <UserIcon className="h-5 w-5 text-gray-500" />
                    </span>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Nome de usuário"
                        className="w-full pl-10 pr-4 py-3 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        required
                    />
                    </div>
                </div>
                <div>
                    <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <EmailIcon className="h-5 w-5 text-gray-500" />
                    </span>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Endereço de e-mail"
                        className="w-full pl-10 pr-4 py-3 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        required
                    />
                    </div>
                </div>
                <div>
                    <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <LockIcon className="h-5 w-5 text-gray-500" />
                    </span>
                    <input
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
                
                <div>
                    <button
                    type="submit"
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-brand-accent hover:bg-brand-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-accent transition-colors"
                    >
                    Criar Conta
                    </button>
                </div>
                </form>

                <div className="mt-6 relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-brand-purple text-gray-400">Ou continue com</span>
                </div>
                </div>

                <div className="mt-6">
                    <button
                    onClick={() => alert("Login com Google não implementado.")}
                    aria-label="Criar conta com Google"
                    className="w-full inline-flex justify-center items-center py-3 px-4 border border-gray-600 rounded-lg shadow-sm bg-brand-light-purple text-sm font-medium text-white hover:bg-brand-light-purple/70 transition-colors"
                    >
                        <GoogleIcon className="w-5 h-5 mr-3" />
                        <span>Criar com Google</span>
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-gray-400">
                Já tem uma conta?{' '}
                <Link to="/login" className="font-medium text-brand-accent hover:underline">
                    Entrar
                </Link>
                </p>
            </>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
