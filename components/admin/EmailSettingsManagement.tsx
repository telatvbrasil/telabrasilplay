
import React, { useState } from 'react';
import { useSettings } from '../../hooks/useSettings';
import type { SmtpSettings } from '../../context/SettingsContext';

const EmailSettingsManagement: React.FC = () => {
    const { settings, updateSettings } = useSettings();
    const [localSmtp, setLocalSmtp] = useState<SmtpSettings>(settings.smtp);
    const [saveMessage, setSaveMessage] = useState('');
    
    const [testEmail, setTestEmail] = useState('');
    const [isTesting, setIsTesting] = useState(false);
    const [testResult, setTestResult] = useState<{ status: 'success' | 'error', message: string } | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setLocalSmtp(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings({ ...settings, smtp: localSmtp });
        setSaveMessage('Configurações salvas com sucesso!');
        setTimeout(() => setSaveMessage(''), 3000);
    };

    const handleSendTest = (e: React.FormEvent) => {
        e.preventDefault();
        if (!testEmail) {
            alert('Por favor, insira um e-mail de destino para o teste.');
            return;
        }
        setIsTesting(true);
        setTestResult(null);

        // Simulate API call to backend to send email
        console.log('[SIMULAÇÃO DE ENVIO DE E-MAIL]');
        console.log('Dados SMTP:', localSmtp);
        console.log(`Enviando de: ${localSmtp.fromEmail}`);
        console.log(`Enviando para: ${testEmail}`);

        setTimeout(() => {
            setIsTesting(false);
            // Simulate a successful response
            if (localSmtp.host && localSmtp.port && localSmtp.fromEmail) {
                 setTestResult({ status: 'success', message: `E-mail de teste (simulado) enviado com sucesso para ${testEmail}!` });
            } else {
                 setTestResult({ status: 'error', message: `Falha ao enviar e-mail. Verifique as configurações de host, porta e e-mail do remetente.` });
            }
        }, 1500);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-8">Configurações de E-mail (SMTP)</h1>
            
            {/* SMTP Settings Form */}
            <form onSubmit={handleSave} className="bg-brand-purple p-6 rounded-lg shadow-lg mb-8">
                <h2 className="text-xl font-semibold mb-4 text-white">Configurações do Servidor</h2>
                <p className="text-sm text-gray-400 mb-6">Insira os dados do seu servidor SMTP para o envio de e-mails da plataforma (cadastro, recuperação de senha, etc).</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" name="host" placeholder="Servidor SMTP (ex: smtp.example.com)" value={localSmtp.host} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    <input type="text" name="port" placeholder="Porta (ex: 587)" value={localSmtp.port} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    <input type="text" name="username" placeholder="Usuário SMTP" value={localSmtp.username} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    <input type="password" name="password" placeholder="Senha SMTP" value={localSmtp.password} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                    <select name="encryption" value={localSmtp.encryption} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                        <option value="tls">TLS</option>
                        <option value="ssl">SSL</option>
                        <option value="none">Nenhuma</option>
                    </select>
                     <input type="email" name="fromEmail" placeholder="E-mail do Remetente" value={localSmtp.fromEmail} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" />
                </div>
                <div className="flex items-center justify-end pt-6">
                    {saveMessage && <p className="text-sm text-green-400 mr-4">{saveMessage}</p>}
                    <button type="submit" className="py-2 px-6 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">
                        Salvar Configurações
                    </button>
                </div>
            </form>

            {/* Test Email Form */}
            <form onSubmit={handleSendTest} className="bg-brand-purple p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-semibold mb-4 text-white">Testar Envio de E-mail</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                    <input type="email" value={testEmail} onChange={(e) => setTestEmail(e.target.value)} placeholder="E-mail de destino do teste" className="flex-grow px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required />
                    <button type="submit" disabled={isTesting} className="py-2 px-6 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 disabled:bg-gray-500 transition-colors">
                        {isTesting ? 'Enviando...' : 'Enviar Teste'}
                    </button>
                </div>
                {testResult && (
                    <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${testResult.status === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {testResult.message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default EmailSettingsManagement;
