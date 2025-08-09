
import React, { useState } from 'react';
import { useChannel } from '../hooks/useChannel';
import type { Channel, LogoPosition } from '../context/ChannelContext';
import FileUploadInput from './admin/FileUploadInput';
import { PlusIcon, TrashIcon } from './icons/AdminIcons';
import { CloseIcon } from './icons/CloseIcon';

const emptyFormState: Omit<Channel, 'id'> = {
    name: '',
    url: '',
    logoUrl: '',
    logoPosition: 'top-right',
};

const ChannelManagement: React.FC = () => {
    const { channels, addChannel, updateChannel, deleteChannel } = useChannel();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingChannel, setEditingChannel] = useState<Channel | null>(null);
    const [formData, setFormData] = useState<Omit<Channel, 'id'>>({ ...emptyFormState });

    const openModalForNew = () => {
        setEditingChannel(null);
        setFormData({ ...emptyFormState });
        setIsModalOpen(true);
    };

    const openModalForEdit = (channel: Channel) => {
        setEditingChannel(channel);
        const { id, ...dataToEdit } = channel;
        setFormData(dataToEdit);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingChannel(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (base64: string) => {
        setFormData(prev => ({ ...prev, logoUrl: base64 }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) {
            alert('O nome do canal é obrigatório.');
            return;
        }

        if (editingChannel) {
            updateChannel({ ...formData, id: editingChannel.id });
        } else {
            addChannel(formData);
        }
        closeModal();
    };

    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Gerenciamento de Canais</h2>
                <button
                    onClick={openModalForNew}
                    className="flex items-center gap-2 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>Adicionar Canal</span>
                </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {channels.map((channel) => (
                    <div key={channel.id} className="bg-brand-light-purple/50 p-3 rounded-lg flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <img src={channel.logoUrl || 'https://via.placeholder.com/40'} alt={channel.name} className="h-10 w-10 object-contain bg-white/10 rounded-full" />
                            <div>
                                <p className="font-bold text-white">{channel.name}</p>
                                <p className="text-xs text-gray-400 truncate max-w-xs">{channel.url || 'URL não definida'}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => openModalForEdit(channel)} className="text-xs py-1 px-2 bg-blue-500 rounded">Editar</button>
                            <button onClick={() => deleteChannel(channel.id)} className="text-xs py-1 px-2 bg-red-500 rounded">Excluir</button>
                        </div>
                    </div>
                ))}
                 {channels.length === 0 && <p className="text-center text-gray-400 py-4">Nenhum canal adicionado.</p>}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
                    <div className="bg-brand-purple w-full max-w-lg rounded-lg shadow-xl">
                        <div className="p-4 border-b border-brand-light-purple flex justify-between items-center">
                            <h3 className="text-xl font-bold">{editingChannel ? 'Editar Canal' : 'Adicionar Canal'}</h3>
                            <button onClick={closeModal}><CloseIcon className="h-6 w-6" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <input type="text" name="name" placeholder="Nome do Canal" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required />
                            <input type="text" name="url" placeholder="URL do Stream (M3U8)" value={formData.url} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Logo do Canal (PNG)</label>
                                <FileUploadInput currentImageUrl={formData.logoUrl} onFileSelect={handleFileChange} />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Posição do Logo no Player</label>
                                <select name="logoPosition" value={formData.logoPosition} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                                    {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as LogoPosition[]).map(pos => (
                                        <option key={pos} value={pos} className="capitalize">{pos.replace('-', ' ')}</option>
                                    ))}
                                </select>
                            </div>
                             <div className="flex justify-end pt-4">
                                 <button type="submit" className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                                    {editingChannel ? 'Salvar Alterações' : 'Criar Canal'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChannelManagement;
