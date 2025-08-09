
import React, { useState, useEffect } from 'react';
import type { PlatformUser } from '../../context/UserListContext';
import { usePlans } from '../../hooks/usePlans';
import { CloseIcon } from '../icons/CloseIcon';

interface UserEditModalProps {
    user: PlatformUser | null;
    onSave: (data: Partial<Omit<PlatformUser, 'id' | 'role'>>, userId?: string) => void;
    onClose: () => void;
}

const emptyFormState: Partial<PlatformUser> = {
    username: '',
    email: '',
    password: '',
    planId: '',
    subscriptionEndDate: ''
};

const UserEditModal: React.FC<UserEditModalProps> = ({ user, onSave, onClose }) => {
    const [formData, setFormData] = useState(emptyFormState);
    const { plans } = usePlans();
    const isEditing = !!user;

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username,
                email: user.email,
                password: '', // Don't show current password
                planId: user.planId,
                subscriptionEndDate: user.subscriptionEndDate
            });
        } else {
            setFormData(emptyFormState);
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // For new users, ensure password is not empty
        if (!isEditing && !formData.password) {
            alert("A senha é obrigatória para novos usuários.");
            return;
        }
        // If password field is empty on edit, don't update it
        const dataToSave = { ...formData };
        if (isEditing && !dataToSave.password) {
            delete dataToSave.password;
        }
        onSave(dataToSave, user?.id);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-brand-purple w-full max-w-lg rounded-lg shadow-xl">
                <div className="p-4 border-b border-brand-light-purple flex justify-between items-center">
                    <h3 className="text-xl font-bold">{isEditing ? `Editar Usuário: ${user.username}`: 'Adicionar Novo Usuário'}</h3>
                    <button onClick={onClose}><CloseIcon className="h-6 w-6" /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Nome de Usuário</label>
                        <input type="text" name="username" value={formData.username || ''} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">E-mail</label>
                        <input type="email" name="email" value={formData.email || ''} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Senha</label>
                        <input type="text" name="password" value={formData.password || ''} onChange={handleInputChange} placeholder={isEditing ? 'Deixe em branco para não alterar' : 'Senha Obrigatória'} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                         <p className="text-xs text-gray-500 mt-1">Em uma aplicação real, a senha deve ser sempre criptografada (hashed).</p>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Plano</label>
                        <select name="planId" value={formData.planId || ''} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                            <option value="">Nenhum</option>
                            {plans.map(plan => (
                                <option key={plan.id} value={plan.id}>{plan.name}</option>
                            ))}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Data de Expiração da Assinatura</label>
                        <input type="date" name="subscriptionEndDate" value={formData.subscriptionEndDate ? formData.subscriptionEndDate.split('T')[0] : ''} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                         <button type="button" onClick={onClose} className="py-2 px-6 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600">
                            Cancelar
                         </button>
                         <button type="submit" className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                            {isEditing ? 'Salvar Alterações' : 'Adicionar Usuário'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserEditModal;
