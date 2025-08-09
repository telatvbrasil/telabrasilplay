
import React, { useState } from 'react';
import { useUserList } from '../../hooks/useUserList';
import { usePlans } from '../../hooks/usePlans';
import { TrashIcon, PlusIcon } from '../icons/AdminIcons';
import UserEditModal from './UserEditModal';
import type { PlatformUser } from '../../context/UserListContext';

const PlatformUserManagement: React.FC = () => {
    const { users, deleteUser, updateUser, addUser } = useUserList();
    const { plans } = usePlans();
    
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<PlatformUser | null>(null);

    const handleOpenModal = (user: PlatformUser | null) => {
        setSelectedUser(user);
        setIsEditModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsEditModalOpen(false);
        setSelectedUser(null);
    };

    const handleSaveUser = (data: Partial<Omit<PlatformUser, 'id' | 'role'>>, userId?: string) => {
        if (userId) {
            updateUser(userId, data);
        } else {
             if (!data.username || !data.email || !data.password) {
                alert("Nome de usuário, e-mail e senha são obrigatórios para novos usuários.");
                return;
            }
            addUser({
                username: data.username,
                email: data.email,
                password: data.password,
                role: 'player',
                planId: data.planId || null,
                subscriptionEndDate: data.subscriptionEndDate || null,
            });
        }
    };

    const getPlanName = (planId: string | null) => {
        if (!planId) return 'Nenhum';
        return plans.find(p => p.id === planId)?.name || 'Plano desconhecido';
    };

    const getUserStatus = (user: { subscriptionEndDate: string | null }): { text: 'Ativo' | 'Inativo'; className: string } => {
        if (!user.subscriptionEndDate) {
            return { text: 'Inativo', className: 'bg-yellow-500/20 text-yellow-400' };
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const expiryDate = new Date(user.subscriptionEndDate);

        if (expiryDate >= today) {
            return { text: 'Ativo', className: 'bg-green-500/20 text-green-400' };
        }
        return { text: 'Inativo', className: 'bg-red-500/20 text-red-400' };
    };
    
    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white">Gerenciar Usuários da Plataforma</h1>
                <button onClick={() => handleOpenModal(null)} className="flex items-center gap-2 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                     <PlusIcon className="h-5 w-5"/>
                     <span>Adicionar Usuário</span>
                 </button>
            </div>
            
             <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-400">
                    <thead className="text-xs text-gray-300 uppercase bg-brand-light-purple/50">
                        <tr>
                            <th className="px-6 py-3">Usuário</th>
                            <th className="px-6 py-3">Plano</th>
                            <th className="px-6 py-3">Expira em</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => {
                            const status = getUserStatus(user);
                            return (
                                <tr key={user.id} className="border-b border-brand-purple hover:bg-brand-light-purple/50">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-white">{user.username}</div>
                                        <div className="text-gray-500">{user.email}</div>
                                    </td>
                                    <td className="px-6 py-4">{getPlanName(user.planId)}</td>
                                    <td className="px-6 py-4">
                                        {user.subscriptionEndDate ? new Date(user.subscriptionEndDate).toLocaleDateString('pt-BR') : 'N/A'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${status.className}`}>{status.text}</span>
                                    </td>
                                    <td className="px-6 py-4 flex items-center gap-2">
                                         <button 
                                            onClick={() => handleOpenModal(user)}
                                            className="py-1 px-3 bg-blue-500 rounded text-white hover:bg-blue-600 text-xs"
                                            title="Editar Usuário"
                                        >
                                            Editar
                                        </button>
                                        <button 
                                            onClick={() => {
                                                if(window.confirm(`Tem certeza que deseja excluir o usuário ${user.username}?`)) {
                                                    deleteUser(user.id)
                                                }
                                            }}
                                            className="p-2 bg-red-600 rounded text-white hover:bg-red-700"
                                            title="Excluir Usuário"
                                        >
                                            <TrashIcon className="h-4 w-4"/>
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                         {users.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-gray-400">Nenhum usuário registrado encontrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isEditModalOpen && (
                <UserEditModal 
                    user={selectedUser}
                    onSave={handleSaveUser}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default PlatformUserManagement;
