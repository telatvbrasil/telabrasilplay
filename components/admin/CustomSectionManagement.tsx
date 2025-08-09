
import React, { useState } from 'react';
import { useCustomSection } from '../../hooks/useCustomSection';
import type { CustomSection, ContentBlock, ContentBlockType } from '../../context/CustomSectionContext';
import { blockTypes } from '../../context/CustomSectionContext';
import FileUploadInput from './FileUploadInput';
import VideoPlayer from '../VideoPlayer';
import { TrashIcon, ArrowUpIcon, ArrowDownIcon, PlusIcon } from '../icons/AdminIcons';
import { CloseIcon } from '../icons/CloseIcon';

// This component is now the editor that lives inside the modal
const SectionEditorModal: React.FC<{
    sectionData: CustomSection;
    onSave: (section: CustomSection) => void;
    onClose: () => void;
}> = ({ sectionData, onSave, onClose }) => {
    const [localSection, setLocalSection] = useState<CustomSection>(sectionData);
    
    const handleSectionChange = (field: keyof CustomSection, value: any) => {
        setLocalSection(prev => ({ ...prev, [field]: value }));
    };

    const handleBlockChange = (blockId: string, field: keyof ContentBlock, value: any) => {
        const newBlocks = localSection.blocks.map(b => 
            b.id === blockId ? { ...b, [field]: value } : b
        );
        handleSectionChange('blocks', newBlocks);
    };

    const addBlock = (type: ContentBlockType) => {
        const newBlock: ContentBlock = { id: crypto.randomUUID(), type, content: '', align: 'center', link: '' };
        handleSectionChange('blocks', [...localSection.blocks, newBlock]);
    };
    
    const deleteBlock = (blockId: string) => {
        handleSectionChange('blocks', localSection.blocks.filter(b => b.id !== blockId));
    };

    const moveBlock = (index: number, direction: 'up' | 'down') => {
        const newBlocks = [...localSection.blocks];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newBlocks.length) return;
        [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
        handleSectionChange('blocks', newBlocks);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(localSection);
    };

    const renderBlockEditor = (block: ContentBlock, index: number) => {
        // ... (this logic is the same as the old component)
        const blockLabel = blockTypes.find(bt => bt.value === block.type)?.label || 'Bloco';
        return (
            <div key={block.id} className="bg-brand-light-purple/50 p-4 rounded-lg space-y-3 relative">
                 <div className="absolute top-2 right-2 flex gap-1">
                    <button type="button" onClick={() => moveBlock(index, 'up')} disabled={index === 0} className="p-1.5 bg-gray-500 rounded disabled:opacity-30"><ArrowUpIcon className="h-4 w-4"/></button>
                    <button type="button" onClick={() => moveBlock(index, 'down')} disabled={index === localSection.blocks.length - 1} className="p-1.5 bg-gray-500 rounded disabled:opacity-30"><ArrowDownIcon className="h-4 w-4"/></button>
                    <button type="button" onClick={() => deleteBlock(block.id)} className="p-1.5 bg-red-600 rounded"><TrashIcon className="h-4 w-4"/></button>
                </div>
                <h4 className="font-semibold text-white">{blockLabel}</h4>
                {block.type === 'image' ? (
                    <FileUploadInput currentImageUrl={block.content} onFileSelect={(b64) => handleBlockChange(block.id, 'content', b64)} />
                ) : (
                    <textarea value={block.content} onChange={e => handleBlockChange(block.id, 'content', e.target.value)} placeholder={block.type === 'video' ? 'Link do Vídeo (YouTube, Vimeo...)' : 'Conteúdo'} rows={block.type === 'text' ? 3 : 1} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                )}
                {(block.type === 'button' || block.type === 'image') && <input type="text" value={block.link} onChange={e => handleBlockChange(block.id, 'link', e.target.value)} placeholder="Link (opcional para imagem)" className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />}
                 <select value={block.align} onChange={e => handleBlockChange(block.id, 'align', e.target.value)} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                    <option value="left">Alinhar à Esquerda</option>
                    <option value="center">Centralizar</option>
                    <option value="right">Alinhar à Direita</option>
                 </select>
                 {block.type === 'video' && block.content && <div className="aspect-video"><VideoPlayer src={block.content} /></div>}
            </div>
        );
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-brand-purple w-full max-w-4xl h-[90vh] rounded-lg shadow-xl flex flex-col">
                <div className="p-4 border-b border-brand-light-purple flex justify-between items-center flex-shrink-0">
                    <h3 className="text-xl font-bold">Editor de Seção</h3>
                    <button onClick={onClose}><CloseIcon className="h-6 w-6" /></button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow flex flex-col overflow-hidden">
                    <div className="p-6 space-y-4 overflow-y-auto flex-grow">
                        <div>
                            <label className="flex items-center gap-3 text-lg font-semibold text-white cursor-pointer">
                                <input type="checkbox" checked={localSection.isEnabled} onChange={e => handleSectionChange('isEnabled', e.target.checked)} className="h-5 w-5 rounded bg-brand-light-purple text-brand-accent focus:ring-brand-accent" />
                                Habilitar esta seção na página inicial
                            </label>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Título da Seção</label>
                            <input type="text" value={localSection.title} onChange={e => handleSectionChange('title', e.target.value)} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                        </div>
                        
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white border-t border-brand-light-purple pt-4">Blocos de Conteúdo</h3>
                            {localSection.blocks.map((block, index) => renderBlockEditor(block, index))}
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4">
                            {blockTypes.map(bt => (
                                <button key={bt.value} type="button" onClick={() => addBlock(bt.value)} className="flex items-center gap-2 py-2 px-3 bg-brand-light-purple text-white font-semibold rounded-lg hover:bg-brand-light-purple/70 transition-colors text-sm">
                                    <PlusIcon className="h-4 w-4" />
                                    <span>{bt.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="p-4 border-t border-brand-light-purple flex justify-end flex-shrink-0">
                        <button type="submit" className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                            Salvar Seção
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// This is the main component that manages the list of sections
const CustomSectionManagement: React.FC = () => {
    const { sections, addSection, updateSection, deleteSection, moveSection } = useCustomSection();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSection, setEditingSection] = useState<CustomSection | null>(null);
    const [message, setMessage] = useState('');

    const handleOpenForNew = () => {
        setEditingSection(null); // No existing section
        setIsModalOpen(true);
    };

    const handleOpenForEdit = (section: CustomSection) => {
        setEditingSection(section);
        setIsModalOpen(true);
    };
    
    const handleSave = (section: CustomSection) => {
        if (editingSection) { // If we were editing an existing section
            updateSection(section);
        } else { // If it's a new section
            addSection(section);
        }
        setIsModalOpen(false);
        setEditingSection(null);
        setMessage('Seção salva com sucesso!');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setEditingSection(null);
    };
    
    const toggleEnabled = (section: CustomSection) => {
        updateSection({ ...section, isEnabled: !section.isEnabled });
    };

    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
             <div className="flex justify-between items-center mb-6">
                 <h1 className="text-3xl font-bold text-white">Gerenciar Seções Customizadas</h1>
                 <button onClick={handleOpenForNew} className="flex items-center gap-2 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                     <PlusIcon className="h-5 w-5"/>
                     <span>Adicionar Seção</span>
                 </button>
             </div>
             {message && <p className="text-sm text-green-400 mb-4">{message}</p>}

             <div className="space-y-3">
                 {sections.map((section, index) => (
                     <div key={section.id} className="bg-brand-light-purple/50 p-3 rounded-lg flex items-center justify-between">
                         <div className="flex items-center gap-4">
                             <div className="flex flex-col gap-2">
                                <button onClick={() => moveSection(index, 'up')} disabled={index === 0} className="p-1.5 bg-gray-500 rounded disabled:opacity-30"><ArrowUpIcon className="h-4 w-4"/></button>
                                <button onClick={() => moveSection(index, 'down')} disabled={index === sections.length - 1} className="p-1.5 bg-gray-500 rounded disabled:opacity-30"><ArrowDownIcon className="h-4 w-4"/></button>
                             </div>
                             <div>
                                <p className="font-bold text-white">{section.title}</p>
                                <p className={`text-xs ${section.isEnabled ? 'text-green-400' : 'text-yellow-400'}`}>
                                    {section.isEnabled ? 'Visível na Home' : 'Oculto'}
                                </p>
                             </div>
                         </div>
                         <div className="flex items-center gap-2">
                            <label className="flex items-center cursor-pointer">
                                <span className="mr-2 text-sm">Visibilidade</span>
                                <div className="relative">
                                    <input type="checkbox" className="sr-only" checked={section.isEnabled} onChange={() => toggleEnabled(section)} />
                                    <div className="block bg-gray-600 w-10 h-6 rounded-full"></div>
                                    <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition ${section.isEnabled ? 'transform translate-x-full bg-green-400' : ''}`}></div>
                                </div>
                            </label>
                            <button onClick={() => handleOpenForEdit(section)} className="py-1 px-3 bg-blue-500 rounded text-sm">Editar</button>
                            <button onClick={() => deleteSection(section.id)} className="p-2 bg-red-600 rounded"><TrashIcon className="h-4 w-4"/></button>
                         </div>
                     </div>
                 ))}
             </div>
             {sections.length === 0 && (
                <div className="text-center py-10 bg-brand-light-purple/20 rounded-lg">
                    <p className="text-gray-400">Nenhuma seção customizada criada ainda.</p>
                    <p className="text-gray-500 text-sm mt-2">Clique em "Adicionar Seção" para começar.</p>
                </div>
             )}

            {isModalOpen && (
                <SectionEditorModal 
                    sectionData={editingSection || { id: '', title: 'Nova Seção', isEnabled: true, blocks: [] }} 
                    onSave={handleSave} 
                    onClose={handleClose} 
                />
            )}
        </div>
    );
};

export default CustomSectionManagement;
