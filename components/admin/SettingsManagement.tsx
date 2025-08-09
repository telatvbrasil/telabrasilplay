
import React, { useState } from 'react';
import { useSettings } from '../../hooks/useSettings';
import type { AppSettings } from '../../context/SettingsContext';
import FileUploadInput from './FileUploadInput';
import { PlusIcon } from '../icons/AdminIcons';
import { CloseIcon } from '../icons/CloseIcon';

const SettingsManagement: React.FC = () => {
    const { settings, updateSettings } = useSettings();
    const [localSettings, setLocalSettings] = useState<AppSettings>(settings);
    const [message, setMessage] = useState('');
    const [isAddGatewayModalOpen, setIsAddGatewayModalOpen] = useState(false);
    const [newGatewayName, setNewGatewayName] = useState('');


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const keys = name.split('.');
        
        setLocalSettings(prev => {
            const newSettings = JSON.parse(JSON.stringify(prev)); // Deep copy
            let current: any = newSettings;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = value;
            return newSettings;
        });
    };
    
    const handleFileChange = (field: string, base64: string) => {
        const keys = field.split('.');
        setLocalSettings(prev => {
            const newSettings = JSON.parse(JSON.stringify(prev));
            let current: any = newSettings;
            // Handle root level property like 'siteLogoUrl'
            if (keys.length === 1) {
                current[keys[0]] = base64;
            } else { // Handle nested properties
                for (let i = 0; i < keys.length - 1; i++) {
                    current = current[keys[i]];
                }
                current[keys[keys.length - 1]] = base64;
            }
            return newSettings;
        });
    };

    const handleAddNewGateway = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Demonstração: O novo gateway "${newGatewayName}" seria adicionado aqui. Esta funcionalidade requer implementação de backend.`);
        setIsAddGatewayModalOpen(false);
        setNewGatewayName('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings(localSettings);
        setMessage('Configurações salvas com sucesso!');
        setTimeout(() => setMessage(''), 3000);
    };

    const renderInput = (label: string, name: string, placeholder = '', type = 'text') => (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
            <input
                id={name}
                name={name}
                type={type}
                value={name.split('.').reduce((acc: any, key) => acc?.[key], localSettings) || ''}
                onChange={handleInputChange}
                placeholder={placeholder}
                className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
            />
        </div>
    );
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-8">Configurações Gerais</h1>
            <form onSubmit={handleSubmit} className="space-y-10">

                {/* Section: Branding */}
                <div className="bg-brand-purple p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-white">Branding do Site</h2>
                    <div className="space-y-4">
                       <div>
                           <label className="block text-sm font-medium text-gray-300 mb-1">Logomarca Principal do Site</label>
                           <FileUploadInput 
                                currentImageUrl={localSettings.siteLogoUrl} 
                                onFileSelect={(base64) => handleFileChange('siteLogoUrl', base64)} 
                           />
                        </div>
                    </div>
                </div>

                {/* Section: Homepage Branding */}
                <div className="bg-brand-purple p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-white">Texto da Página Inicial</h2>
                    <div className="space-y-4">
                        {renderInput('Título Principal', 'homePage.headline', 'ex: Tv ao vivo, novelas e mais')}
                        {renderInput('Subtítulo', 'homePage.subheadline', 'ex: assista nossos canais...')}
                    </div>
                </div>

                {/* Section: Admin Account */}
                <div className="bg-brand-purple p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-white">Conta do Administrador</h2>
                    <div className="space-y-4">
                        {renderInput('Nova Senha do Admin', 'adminPassword', 'Deixe em branco para não alterar', 'password')}
                    </div>
                </div>
                
                {/* Section: Payment Gateway */}
                <div className="bg-brand-purple p-6 rounded-lg">
                     <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-white">Configurações do Gateway de Pagamento</h2>
                        <button 
                            type="button"
                            onClick={() => setIsAddGatewayModalOpen(true)}
                            className="flex items-center gap-2 py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            <PlusIcon className="h-5 w-5" />
                            <span>Adicionar Novo Banco</span>
                        </button>
                    </div>
                    <div className="space-y-4">
                        <div className="border border-brand-light-purple p-4 rounded-lg space-y-4">
                            {renderInput('Nome do Gateway 1', 'paymentGatewayNames.mercadoPago')}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {renderInput('Public Key', 'paymentGateway.mercadoPago.publicKey')}
                                {renderInput('Access Token', 'paymentGateway.mercadoPago.accessToken')}
                            </div>
                        </div>
                         <div className="border border-brand-light-purple p-4 rounded-lg space-y-4">
                            {renderInput('Nome do Gateway 2', 'paymentGatewayNames.pagSeguro')}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {renderInput('E-mail', 'paymentGateway.pagSeguro.email')}
                                {renderInput('Token', 'paymentGateway.pagSeguro.token')}
                            </div>
                        </div>
                         <div className="border border-brand-light-purple p-4 rounded-lg space-y-4">
                             {renderInput('Nome do Gateway 3', 'paymentGatewayNames.infinitePay')}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {renderInput('API Key', 'paymentGateway.infinitePay.apiKey')}
                                {renderInput('API Secret', 'paymentGateway.infinitePay.apiSecret')}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section: How It Works */}
                <div className="bg-brand-purple p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-white">Seção "Como Funciona"</h2>
                    <div className="space-y-4">
                        <div>
                           <label className="block text-sm font-medium text-gray-300 mb-1">Imagem do Dispositivo (PNG)</label>
                           <FileUploadInput 
                                currentImageUrl={localSettings.howItWorks.deviceImageUrl} 
                                onFileSelect={(base64) => handleFileChange('howItWorks.deviceImageUrl', base64)} 
                           />
                        </div>
                         <div>
                           <label className="block text-sm font-medium text-gray-300 mb-1">Logo Telabrasil IPTV</label>
                           <FileUploadInput 
                                currentImageUrl={localSettings.howItWorks.logoUrl} 
                                onFileSelect={(base64) => handleFileChange('howItWorks.logoUrl', base64)} 
                           />
                        </div>
                        <div>
                            <label htmlFor="howItWorks.text" className="block text-sm font-medium text-gray-300 mb-1">Texto Explicativo</label>
                            <textarea
                                id="howItWorks.text"
                                name="howItWorks.text"
                                value={localSettings.howItWorks.text}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                            />
                        </div>
                    </div>
                </div>

                {/* Section: Footer */}
                <div className="bg-brand-purple p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-white">Informações do Rodapé</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {renderInput('Nome da Empresa', 'footer.companyName')}
                        {renderInput('Endereço', 'footer.address')}
                        {renderInput('CNPJ', 'footer.cnpj')}
                        {renderInput('Email de Contato', 'footer.email')}
                        {renderInput('Telefones', 'footer.phones')}
                        {renderInput('Texto de Copyright', 'footer.copyrightText')}
                        {renderInput('Link Facebook', 'footer.socials.facebook')}
                        {renderInput('Link Twitter', 'footer.socials.twitter')}
                        {renderInput('Link Instagram', 'footer.socials.instagram')}
                    </div>
                </div>
                
                {/* Section: WhatsApp */}
                <div className="bg-brand-purple p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4 text-white">Botão Flutuante do WhatsApp</h2>
                    <div className="space-y-4">
                        {renderInput('Número do WhatsApp (ex: 5511987654321)', 'whatsapp.number')}
                        {renderInput('Mensagem Automática', 'whatsapp.message')}
                    </div>
                </div>

                <div className="flex items-center justify-end pt-4">
                     {message && <p className="text-sm text-green-400 mr-4">{message}</p>}
                    <button
                        type="submit"
                        className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover disabled:bg-gray-500 transition-colors"
                    >
                        Salvar Todas as Configurações
                    </button>
                </div>
            </form>

             {isAddGatewayModalOpen && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
                    <div className="bg-brand-purple w-full max-w-md rounded-lg shadow-xl">
                        <div className="p-4 border-b border-brand-light-purple flex justify-between items-center">
                            <h3 className="text-xl font-bold">Adicionar Novo Gateway (Banco)</h3>
                            <button onClick={() => setIsAddGatewayModalOpen(false)}><CloseIcon className="h-6 w-6" /></button>
                        </div>
                        <form onSubmit={handleAddNewGateway} className="p-6 space-y-4">
                            <div>
                                <label htmlFor="gatewayName" className="block text-sm font-medium text-gray-300 mb-1">Nome do Gateway</label>
                                <input
                                    id="gatewayName"
                                    type="text"
                                    value={newGatewayName}
                                    onChange={(e) => setNewGatewayName(e.target.value)}
                                    placeholder="ex: Stripe, PayPal, etc."
                                    className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white"
                                    required
                                />
                                 <p className="text-xs text-gray-400 mt-2">Esta é uma funcionalidade de demonstração. Novos gateways não serão salvos permanentemente.</p>
                            </div>
                             <div className="flex justify-end pt-4">
                                 <button type="submit" className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                                    Adicionar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SettingsManagement;
