
import React, { useState } from 'react';
import { useNews } from '../../hooks/useNews';
import type { NewsItem } from '../../context/NewsContext';
import FileUploadInput from './FileUploadInput';

const categories = ['Novidades', 'Novelas', 'Filmes', 'Séries'] as const;
type Category = typeof categories[number];

const NewsManagement: React.FC = () => {
    const { newsItems, addNewsItem, updateNewsItem, deleteNewsItem } = useNews();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
    
    const initialFormState: Omit<NewsItem, 'id'> = {
        category: 'Novidades',
        imageUrl: '',
    };
    const [formData, setFormData] = useState<Omit<NewsItem, 'id'>>(initialFormState);

    const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value as Category }));
    };

    const handleFileSelect = (base64: string) => {
        setFormData(prev => ({ ...prev, imageUrl: base64 }));
    };

    const resetFormAndClose = () => {
        setFormData(initialFormState);
        setEditingItem(null);
        setIsFormVisible(false);
    };

    const handleOpenForNew = () => {
        setEditingItem(null);
        setFormData(initialFormState);
        setIsFormVisible(true);
    };

    const handleEdit = (item: NewsItem) => {
        setEditingItem(item);
        setFormData({
            category: item.category,
            imageUrl: item.imageUrl,
        });
        setIsFormVisible(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.imageUrl) {
            alert('Por favor, adicione uma imagem.');
            return;
        }
        if (editingItem) {
            updateNewsItem({ ...formData, id: editingItem.id });
        } else {
            addNewsItem(formData);
        }
        resetFormAndClose();
    };

    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Gerenciar Novidades</h2>
                <button
                    onClick={isFormVisible ? resetFormAndClose : handleOpenForNew}
                    className="py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors"
                >
                    {isFormVisible ? 'Cancelar' : 'Adicionar Nova'}
                </button>
            </div>

            {isFormVisible && (
                 <form onSubmit={handleSubmit} className="space-y-4 mb-6 bg-brand-light-purple/50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold">{editingItem ? `Editando: ${editingItem.category}` : 'Nova Novidade'}</h3>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Categoria</label>
                        <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent">
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Imagem</label>
                        <FileUploadInput currentImageUrl={formData.imageUrl} onFileSelect={handleFileSelect} />
                    </div>
                    <div className="flex gap-4">
                        <button type="submit" className="flex-1 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors">Salvar</button>
                        <button type="button" onClick={resetFormAndClose} className="flex-1 py-2 px-4 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors">Cancelar</button>
                    </div>
                 </form>
            )}

            <div className="space-y-4">
                {categories.map(category => (
                    <div key={category}>
                        <h3 className="text-lg font-semibold text-brand-accent mb-2">{category}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {newsItems.filter(item => item.category === category).map(item => (
                                <div key={item.id} className="bg-brand-light-purple/50 p-3 rounded-lg flex flex-col justify-between">
                                    <img src={item.imageUrl} alt={item.category} className="w-full h-40 object-cover rounded-md mb-2"/>
                                    <p className="font-bold text-white truncate">{item.category}</p>
                                    <div className="flex gap-2 mt-2">
                                        <button onClick={() => handleEdit(item)} className="text-xs py-1 px-2 bg-blue-500 rounded">Editar</button>
                                        <button onClick={() => deleteNewsItem(item.id)} className="text-xs py-1 px-2 bg-red-500 rounded">Excluir</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewsManagement;