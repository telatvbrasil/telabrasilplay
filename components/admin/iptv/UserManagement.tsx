
import React, { useState, useMemo } from 'react';
import { useIptvUser } from '../../../hooks/useIptvUser';
import type { IptvUser } from '../../../context/IptvUserContext';
import { PlusIcon } from '../../icons/AdminIcons';

const UserManagement: React.FC = () => {
    const { iptvUsers, addIptvUser, updateIptvUser, deleteIptvUser, addNoticeToUser } = useIptvUser();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingUser, setEditingUser] = useState<IptvUser | null>(null);
    
    const emptyFormState: Omit<IptvUser, 'id'> = { username: '', password: '', email: '', startDate: '', accessEndDate: '', notices: [] };
    const [formData, setFormData] = useState<Omit<IptvUser, 'id'>>({ ...emptyFormState });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const resetForm = () => {
        setFormData({ ...emptyFormState });
        setEditingUser(null);
        setIsFormVisible(false);
    };

    const handleEdit = (user: IptvUser) => {
        setEditingUser(user);
        setFormData({
            username: user.username,
            password: user.password,
            email: user.email,
            startDate: user.startDate,
            accessEndDate: user.accessEndDate,
            notices: user.notices || []
        });
        setIsFormVisible(true);
    };
    
    const handleSendNotice = (userId: string) => {
        const notice = prompt("Digite o aviso que deseja enviar para este usuário:");
        if (notice) {
            addNoticeToUser(userId, notice);
            alert("Aviso enviado! O usuário o verá na próxima vez que abrir o player.");
        }
    };

    const handleToggleForm = () => {
        if (isFormVisible && !editingUser) {
            setIsFormVisible(false);
        } else {
            setEditingUser(null);
            setFormData({ ...emptyFormState });
            setIsFormVisible(true);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.username || !formData.password || !formData.startDate || !formData.accessEndDate) {
            alert('Preencha todos os campos obrigatórios.');
            return;
        }

        if (editingUser) {
            updateIptvUser({ ...formData, id: editingUser.id });
        } else {
            addIptvUser(formData);
        }
        resetForm();
    };
    
    const getUserStatus = (user: IptvUser): { text: 'Ativo' | 'Expirado'; className: string } => {
        const today = new Date();
        today.setHours(0,0,0,0);
        const expiryDate = new Date(user.accessEndDate);
        
        if (expiryDate >= today) {
            return { text: 'Ativo', className: 'bg-green-500/20 text-green-400' };
        }
        return { text: 'Expirado', className: 'bg-red-500/20 text-red-400' };
    };

    const sortedUsers = useMemo(() => 
        [...iptvUsers].sort((a,b) => a.username.localeCompare(b.username)),
    [iptvUsers]);

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Gerenciar Usuários de IPTV</h2>
                <button 
                    onClick={handleToggleForm}
                    className="flex items-center gap-2 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors"
                >
                    {isFormVisible && !editingUser ? (
                        'Cancelar'
                    ) : (
                        <>
                            <PlusIcon className="h-5 w-5" />
                            <span>Adicionar Usuário</span>
                        </>
                    )}
                </button>
            </div>

            {isFormVisible && (
                 <form onSubmit={handleSubmit} className="space-y-4 mb-6 bg-brand-light-purple/50 p-4 rounded-lg">
                     <h3 className="text-lg font-semibold">{editingUser ? 'Editando Usuário' : 'Novo Usuário'}</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" name="username" placeholder="Nome de usuário" value={formData.username} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                        <input type="text" name="password" placeholder="Senha" value={formData.password} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                        <input type="email" name="email" placeholder="E-mail (opcional)" value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                        <div>
                            <label className="text-xs text-gray-400">Início do Acesso</label>
                            <input type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                        </div>
                        <div>
                            <label className="text-xs text-gray-400">Fim do Acesso</label>
                            <input type="date" name="accessEndDate" value={formData.accessEndDate} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                        </div>
                     </div>
                     <div className="flex gap-4 pt-2">
                        <button type="submit" className="flex-1 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">Salvar</button>
                        {editingUser && <button type="button" onClick={resetForm} className="flex-1 py-2 px-4 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600">Cancelar Edição</button>}
                    </div>
                 </form>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-400">
                    <thead className="text-xs text-gray-300 uppercase bg-brand-light-purple/50">
                        <tr>
                            <th className="px-6 py-3">Usuário</th>
                            <th className="px-6 py-3">Expira em</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedUsers.map(user => {
                            const status = getUserStatus(user);
                            return (
                                <tr key={user.id} className="border-b border-brand-purple hover:bg-brand-light-purple/50">
                                    <td className="px-6 py-4 font-medium text-white">{user.username}</td>
                                    <td className="px-6 py-4">{new Date(user.accessEndDate).toLocaleDateString('pt-BR')}</td>
                                    <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-medium rounded-full ${status.className}`}>{status.text}</span></td>
                                    <td className="px-6 py-4 flex flex-wrap gap-2">
                                        <button onClick={() => handleEdit(user)} className="text-xs py-1 px-2 bg-blue-500 rounded">Editar</button>
                                        <button onClick={() => deleteIptvUser(user.id)} className="text-xs py-1 px-2 bg-red-500 rounded">Excluir</button>
                                        <button onClick={() => handleSendNotice(user.id)} className="text-xs py-1 px-2 bg-yellow-500 text-black rounded">Aviso</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default UserManagement;
