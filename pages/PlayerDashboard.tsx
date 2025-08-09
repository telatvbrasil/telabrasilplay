
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usePlans } from '../hooks/usePlans';
import PlanCard from '../components/PlanCard';
import { UserIcon } from '../components/icons/UserIcon';
import { LockIcon } from '../components/icons/LockIcon';
import { PhotoIcon } from '../components/icons/PhotoIcon';

const PlayerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { plans } = usePlans();
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
      username: user?.username || 'Usuário',
      email: 'player@example.com' // Mock email
  });
  // Use a temporary state for the form to allow cancellation
  const [tempProfileData, setTempProfileData] = useState(profileData);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setTempProfileData({
          ...tempProfileData,
          [e.target.name]: e.target.value
      });
  };

  const handleProfileSave = (e: React.FormEvent) => {
      e.preventDefault();
      // In a real app, you'd call an API here.
      setProfileData(tempProfileData);
      setIsEditing(false);
      alert('Perfil atualizado! (Esta é uma demonstração)');
  };


  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-4">
        Bem-vindo, <span className="text-brand-accent">{profileData.username}</span>!
      </h1>
      <p className="text-lg text-gray-300 mb-8">Escolha um plano abaixo ou gerencie seu perfil ao lado.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content: Plans */}
        <div className="lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">Assine um Plano</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {plans.map(plan => (
                      <PlanCard key={plan.id} plan={plan} />
                  ))}
              </div>
            </div>
        </div>

        {/* Sidebar: Profile */}
        <div className="lg:col-span-1">
          <div className="bg-brand-purple rounded-lg p-6 sticky top-24">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-white">Meu Perfil</h2>
                {!isEditing && (
                    <button onClick={() => { setTempProfileData(profileData); setIsEditing(true); }} className="text-sm text-brand-accent hover:underline">
                        Editar
                    </button>
                )}
            </div>
            
            {isEditing ? (
                <form onSubmit={handleProfileSave} className="space-y-4">
                    <div className="flex flex-col items-center">
                       <div className="relative mb-4">
                           <UserIcon className="h-24 w-24 text-gray-400 bg-brand-light-purple rounded-full p-4"/>
                           <button type="button" className="absolute bottom-0 right-0 bg-brand-accent text-black rounded-full p-1.5 hover:bg-brand-accent-hover" title="Alterar Foto (Não Implementado)">
                              <PhotoIcon className="h-4 w-4" />
                           </button>
                       </div>
                    </div>
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-400">Nome de Usuário</label>
                        <input type="text" name="username" id="username" value={tempProfileData.username} onChange={handleProfileChange} className="mt-1 w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-400">Email</label>
                        <input type="email" name="email" id="email" value={tempProfileData.email} onChange={handleProfileChange} className="mt-1 w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                    </div>
                    <div className="flex gap-2 pt-2">
                         <button type="button" onClick={() => setIsEditing(false)} className="w-full py-2 px-4 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors">
                            Cancelar
                        </button>
                        <button type="submit" className="w-full py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors">
                            Salvar
                        </button>
                    </div>
                </form>
            ) : (
                <div className="flex flex-col items-center">
                    <div className="relative mb-4">
                        <UserIcon className="h-24 w-24 text-gray-400 bg-brand-light-purple rounded-full p-4"/>
                    </div>
                    <p className="text-xl font-bold text-white">{profileData.username}</p>
                    <p className="text-sm text-gray-400">{profileData.email}</p>

                    <div className="w-full bg-brand-light-purple p-4 rounded-lg my-6 text-center">
                        <p className="text-gray-300 text-sm uppercase tracking-wider">Assinatura</p>
                        <p className="text-lg font-bold text-brand-accent">Plano Premium</p>
                        <p className="text-xs text-gray-400">Renova em: 2024-12-31</p>
                    </div>

                     <button className="w-full flex items-center justify-center gap-2 py-2 px-4 mb-3 bg-brand-light-purple/70 text-white font-semibold rounded-lg hover:bg-brand-light-purple transition-colors" title="Alterar Senha (Não Implementado)">
                        <LockIcon className="h-5 w-5" />
                        <span>Alterar Senha</span>
                    </button>
                </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default PlayerDashboard;
