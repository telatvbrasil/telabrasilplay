
import React, { useState } from 'react';
import { useSettings } from '../../../hooks/useSettings';
import type { AppSettings } from '../../../context/SettingsContext';
import FileUploadInput from '../FileUploadInput';

const IptvCustomizationManagement: React.FC = () => {
    const { settings, updateSettings } = useSettings();
    const [localIptvSettings, setLocalIptvSettings] = useState(settings.iptv);
    const [message, setMessage] = useState('');

    const handleFileChange = (field: keyof typeof localIptvSettings, base64: string) => {
        setLocalIptvSettings(prev => ({
            ...prev,
            [field]: base64,
        }));
    };
    
    const handleIptvInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setLocalIptvSettings(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings({
            ...settings,
            iptv: localIptvSettings
        });
        setMessage('Personalização salva com sucesso!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4">Personalização do Player de IPTV</h2>
            <p className="text-sm text-gray-400 mb-6">Altere a aparência das seções e da página de login do seu player de IPTV.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-brand-light-purple/30 p-4 rounded-lg space-y-4">
                    <h3 className="text-lg font-medium text-brand-accent">Página de Login</h3>
                    <div>
                       <label className="block text-sm font-medium text-gray-300 mb-2">Imagem de Fundo da Página de Login</label>
                       <FileUploadInput 
                            currentImageUrl={localIptvSettings.loginBackgroundUrl} 
                            onFileSelect={(base64) => handleFileChange('loginBackgroundUrl', base64)} 
                       />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-300 mb-2">Logomarca da Página de Login</label>
                       <FileUploadInput 
                            currentImageUrl={localIptvSettings.loginLogoUrl} 
                            onFileSelect={(base64) => handleFileChange('loginLogoUrl', base64)} 
                       />
                    </div>
                </div>

                <div className="bg-brand-light-purple/30 p-4 rounded-lg space-y-4">
                    <h3 className="text-lg font-medium text-brand-accent">Seção "Assine Já" (Página Inicial)</h3>
                    <div>
                       <label className="block text-sm font-medium text-gray-300 mb-2">Imagem de Fundo da Seção</label>
                       <FileUploadInput 
                            currentImageUrl={localIptvSettings.playerSectionBackgroundUrl || ''} 
                            onFileSelect={(base64) => handleFileChange('playerSectionBackgroundUrl', base64)} 
                       />
                    </div>
                </div>

                 <div className="bg-brand-light-purple/30 p-4 rounded-lg space-y-4">
                    <h3 className="text-lg font-medium text-brand-accent">Seção "Assista na TV" (Página do Player)</h3>
                    <div>
                       <label className="block text-sm font-medium text-gray-300 mb-2">Imagem da TV</label>
                       <FileUploadInput 
                            currentImageUrl={localIptvSettings.watchOnTvImageUrl || ''} 
                            onFileSelect={(base64) => handleFileChange('watchOnTvImageUrl', base64)} 
                       />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Título</label>
                        <input type="text" name="watchOnTvHeadline" value={localIptvSettings.watchOnTvHeadline || ''} onChange={handleIptvInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Subtítulo</label>
                        <textarea name="watchOnTvSubheadline" value={localIptvSettings.watchOnTvSubheadline || ''} onChange={handleIptvInputChange} rows={3} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    </div>
                </div>


                <div className="flex items-center justify-end pt-4">
                     {message && <p className="text-sm text-green-400 mr-4">{message}</p>}
                    <button
                        type="submit"
                        className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover disabled:bg-gray-500 transition-colors"
                    >
                        Salvar Personalização
                    </button>
                </div>
            </form>
        </div>
    );
};

export default IptvCustomizationManagement;
