import React, { useState } from 'react';
import { useMedia } from '../../../hooks/useMedia';
import type { MediaItem, Season, Episode, MediaCategory } from '../../../context/MediaContext';
import { mediaCategories } from '../../../context/MediaContext';
import FileUploadInput from '../FileUploadInput';
import { PlusIcon } from '../../icons/AdminIcons';
import { CloseIcon } from '../../icons/CloseIcon';
import { StarIcon } from '../../icons/StarIcon';


const emptyFormState: Omit<MediaItem, 'id'> = {
    title: '',
    description: '',
    category: 'Séries',
    bannerImageUrl: '',
    heroImageUrl: '',
    ribbonText: '',
    isFeatured: false,
    seasons: [{ id: crypto.randomUUID(), title: 'Temporada 1', episodes: [] }],
    movieVideoUrl: '',
};

const MediaContentManagement: React.FC = () => {
    const { mediaItems, addMediaItem, updateMediaItem, deleteMediaItem } = useMedia();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
    const [formData, setFormData] = useState<Omit<MediaItem, 'id'>>({ ...emptyFormState });
    const [bulkAddLinks, setBulkAddLinks] = useState<string[]>([]);

    const openModalForNew = (category: MediaCategory) => {
        setEditingItem(null);
        const newSeasons = [{ id: crypto.randomUUID(), title: 'Temporada 1', episodes: [] }];
        setFormData({ ...emptyFormState, category, seasons: category !== 'Filmes' ? newSeasons : [] });
        setBulkAddLinks(new Array(newSeasons.length).fill(''));
        setIsModalOpen(true);
    };

    const openModalForEdit = (item: MediaItem) => {
        setEditingItem(item);
        const { id, ...dataToEdit } = item;
        setFormData(dataToEdit);
        setBulkAddLinks(new Array(item.seasons?.length || 0).fill(''));
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setBulkAddLinks([]);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        setFormData(prev => ({ 
            ...prev, 
            [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value 
        }));
    };
    
    const handleFileChange = (field: 'bannerImageUrl' | 'heroImageUrl', base64: string) => {
        setFormData(prev => ({ ...prev, [field]: base64 }));
    };

    const handleSeasonChange = (seasonIndex: number, field: 'title', value: string) => {
        const newSeasons = [...(formData.seasons || [])];
        newSeasons[seasonIndex] = { ...newSeasons[seasonIndex], [field]: value };
        setFormData(prev => ({ ...prev, seasons: newSeasons }));
    };

    const handleEpisodeChange = (seasonIndex: number, episodeIndex: number, field: 'title' | 'videoUrl', value: string) => {
        const newSeasons = [...(formData.seasons || [])];
        const newEpisodes = [...newSeasons[seasonIndex].episodes];
        newEpisodes[episodeIndex] = { ...newEpisodes[episodeIndex], [field]: value };
        newSeasons[seasonIndex] = { ...newSeasons[seasonIndex], episodes: newEpisodes };
        setFormData(prev => ({ ...prev, seasons: newSeasons }));
    };
    
    const addSeason = () => {
        const newSeason: Season = { id: crypto.randomUUID(), title: `Temporada ${(formData.seasons?.length || 0) + 1}`, episodes: [] };
        setFormData(prev => ({ ...prev, seasons: [...(prev.seasons || []), newSeason] }));
        setBulkAddLinks(prev => [...prev, '']);
    };
    
    const addEpisode = (seasonIndex: number) => {
        const newEpisode: Episode = { id: crypto.randomUUID(), title: `Episódio ${(formData.seasons?.[seasonIndex].episodes.length || 0) + 1}`, videoUrl: '' };
        const newSeasons = [...(formData.seasons || [])];
        newSeasons[seasonIndex].episodes.push(newEpisode);
        setFormData(prev => ({ ...prev, seasons: newSeasons }));
    };
    
    const removeEpisode = (seasonIndex: number, episodeIndex: number) => {
        const newSeasons = [...(formData.seasons || [])];
        newSeasons[seasonIndex].episodes.splice(episodeIndex, 1);
        setFormData(prev => ({...prev, seasons: newSeasons}));
    }

    const handleBulkAddEpisodes = (seasonIndex: number) => {
        const linksText = bulkAddLinks[seasonIndex];
        if (!linksText || !linksText.trim()) {
            alert("A caixa de texto de links em massa está vazia.");
            return;
        }

        const links = linksText.trim().split('\n').filter(link => link.trim() !== '');
        if (links.length === 0) {
            alert("Nenhum link válido encontrado na caixa de texto.");
            return;
        }
        
        const newSeasons = JSON.parse(JSON.stringify(formData.seasons || []));
        const targetSeason = newSeasons[seasonIndex];
        if (!targetSeason) return;

        const currentEpisodeCount = targetSeason.episodes.length;
        const prefix = formData.category === 'Novelas' ? 'Capítulo' : 'Episódio';

        const newEpisodes: Episode[] = links.map((link, index) => ({
            id: crypto.randomUUID(),
            title: `${prefix} ${String(currentEpisodeCount + index + 1).padStart(2, '0')}`,
            videoUrl: link.trim(),
            watched: false,
        }));

        targetSeason.episodes.push(...newEpisodes);

        setFormData(prev => ({
            ...prev,
            seasons: newSeasons
        }));

        const newBulkLinks = [...bulkAddLinks];
        newBulkLinks[seasonIndex] = '';
        setBulkAddLinks(newBulkLinks);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || !formData.bannerImageUrl || !formData.heroImageUrl) {
            alert('Título e imagens são obrigatórios.');
            return;
        }

        if (editingItem) {
            updateMediaItem({ ...formData, id: editingItem.id });
        } else {
            addMediaItem({ ...formData });
        }
        closeModal();
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-6">Gerenciar Conteúdo</h2>
            
            {/* Media List by Category */}
            <div className="space-y-8">
                {mediaCategories.map(category => (
                    <div key={category}>
                        <div className="flex justify-between items-center mb-4 pb-2 border-b border-brand-light-purple/30">
                            <h3 className="text-xl font-bold text-brand-accent">{category}</h3>
                            <button
                                onClick={() => openModalForNew(category)}
                                className="flex items-center gap-2 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors text-sm"
                            >
                                <PlusIcon className="h-5 w-5" />
                                <span>Adicionar em {category}</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {mediaItems.filter(item => item.category === category).map(item => (
                                <div key={item.id} className="bg-brand-light-purple/50 p-3 rounded-lg relative">
                                    {item.isFeatured && <StarIcon className="h-5 w-5 text-yellow-400 absolute top-2 right-2"/>}
                                    <img src={item.bannerImageUrl} alt={item.title} className="w-full h-48 object-cover rounded-md mb-2"/>
                                    <p className="font-bold text-white truncate">{item.title}</p>
                                    <p className="text-sm text-gray-400">{item.category}</p>
                                    <div className="flex gap-2 mt-2">
                                        <button onClick={() => openModalForEdit(item)} className="text-xs py-1 px-2 bg-blue-500 rounded">Editar</button>
                                        <button onClick={() => deleteMediaItem(item.id)} className="text-xs py-1 px-2 bg-red-500 rounded">Excluir</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                         {mediaItems.filter(item => item.category === category).length === 0 && (
                            <div className="text-center py-8 bg-brand-light-purple/20 rounded-lg">
                                <p className="text-gray-400">Nenhum conteúdo adicionado nesta categoria ainda.</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Modal for Add/Edit */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 z-40 flex items-center justify-center p-4">
                    <div className="bg-brand-purple w-full max-w-4xl h-[90vh] rounded-lg shadow-xl flex flex-col">
                        <div className="p-4 border-b border-brand-light-purple flex justify-between items-center flex-shrink-0">
                            <h3 className="text-xl font-bold">{editingItem ? 'Editar Conteúdo' : 'Adicionar Conteúdo'}</h3>
                            <button onClick={closeModal}><CloseIcon className="h-6 w-6" /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="flex-grow flex flex-col overflow-hidden">
                             <div className="p-6 space-y-4 overflow-y-auto flex-grow">
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" name="title" placeholder="Título" value={formData.title} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required />
                                    <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                                        {mediaCategories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                 </div>
                                 <textarea name="description" placeholder="Descrição" value={formData.description || ''} onChange={handleInputChange} rows={3} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                                    <input type="text" name="ribbonText" placeholder="Texto da Tarja (ex: Lançamento)" value={formData.ribbonText || ''} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                                    <label className="flex items-center gap-2 text-white p-2">
                                        <input type="checkbox" name="isFeatured" checked={!!formData.isFeatured} onChange={handleInputChange} className="h-4 w-4 rounded bg-brand-light-purple text-brand-accent focus:ring-brand-accent"/>
                                        Destacar no carrossel principal
                                    </label>
                                 </div>
                                 
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Imagem do Banner (Carrossel)</label>
                                        <FileUploadInput currentImageUrl={formData.bannerImageUrl} onFileSelect={(b64) => handleFileChange('bannerImageUrl', b64)} />
                                    </div>
                                     <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Imagem de Herói (Detalhes)</label>
                                        <FileUploadInput currentImageUrl={formData.heroImageUrl} onFileSelect={(b64) => handleFileChange('heroImageUrl', b64)} />
                                    </div>
                                 </div>

                                 {formData.category !== 'Filmes' ? (
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-semibold border-t border-brand-light-purple pt-4">Temporadas e Episódios</h4>
                                        {formData.seasons?.map((season, sIndex) => (
                                            <div key={season.id} className="p-4 bg-brand-light-purple/50 rounded-lg space-y-3">
                                                <input type="text" placeholder="Título da Temporada" value={season.title} onChange={(e) => handleSeasonChange(sIndex, 'title', e.target.value)} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white"/>
                                                {season.episodes.map((ep, eIndex) => (
                                                    <div key={ep.id} className="flex items-center gap-2">
                                                        <input type="text" placeholder="Título do Episódio" value={ep.title} onChange={(e) => handleEpisodeChange(sIndex, eIndex, 'title', e.target.value)} className="flex-1 px-3 py-2 bg-brand-dark border-brand-purple rounded-lg"/>
                                                        <input type="text" placeholder="URL do Vídeo" value={ep.videoUrl} onChange={(e) => handleEpisodeChange(sIndex, eIndex, 'videoUrl', e.target.value)} className="flex-1 px-3 py-2 bg-brand-dark border-brand-purple rounded-lg"/>
                                                        <button type="button" onClick={() => removeEpisode(sIndex, eIndex)} className="p-2 bg-red-600 rounded"><CloseIcon className="h-4 w-4"/></button>
                                                    </div>
                                                ))}
                                                <button type="button" onClick={() => addEpisode(sIndex)} className="text-sm py-1 px-3 bg-blue-500 rounded">Adicionar Episódio</button>
                                                
                                                {/* Bulk Add Section */}
                                                <div className="mt-4 pt-4 border-t border-brand-purple/30">
                                                    <h5 className="text-base font-semibold text-gray-200 mb-2">Adicionar Episódios em Massa</h5>
                                                    <textarea
                                                        placeholder="Cole os links dos vídeos aqui (um por linha)"
                                                        className="w-full h-24 p-2 bg-brand-dark border border-brand-purple rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                                                        value={bulkAddLinks[sIndex] || ''}
                                                        onChange={(e) => {
                                                            const newBulkLinks = [...bulkAddLinks];
                                                            newBulkLinks[sIndex] = e.target.value;
                                                            setBulkAddLinks(newBulkLinks);
                                                        }}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => handleBulkAddEpisodes(sIndex)}
                                                        className="mt-2 text-sm py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors"
                                                    >
                                                        Processar e Adicionar Links
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        <button type="button" onClick={addSeason} className="text-sm py-1 px-3 bg-green-500 rounded">Adicionar Temporada</button>
                                    </div>
                                 ) : (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">URL do Vídeo do Filme</label>
                                        <input type="text" name="movieVideoUrl" placeholder="URL do Vídeo" value={formData.movieVideoUrl || ''} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                                    </div>
                                 )}
                             </div>
                            <div className="p-4 border-t border-brand-light-purple flex justify-end flex-shrink-0">
                                 <button type="submit" className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                                    {editingItem ? 'Salvar Alterações' : 'Criar Conteúdo'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MediaContentManagement;