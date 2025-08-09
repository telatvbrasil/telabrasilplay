
import React, { useState, useCallback } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import DashboardCard from '../DashboardCard';
import ChannelManagement from '../ChannelManagement';
import ScheduleManagement from '../ScheduleManagement';
import { generateMarketingContent } from '../../services/geminiService';

const dailyRevenueData: any[] = [];
const userSignupsData: any[] = [];


const DashboardView: React.FC = () => {
    const [topic, setTopic] = useState('um novo jogo de slot chamado "Cosmic Cash"');
    const [generatedContent, setGeneratedContent] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = useCallback(async () => {
        if (!topic) {
            alert('Por favor, insira um tópico para o conteúdo de marketing.');
            return;
        }
        setIsLoading(true);
        setGeneratedContent('');
        try {
            const content = await generateMarketingContent(topic);
            setGeneratedContent(content);
        } catch (error) {
            console.error('Error generating content:', error);
            setGeneratedContent('Falha ao gerar conteúdo. Verifique o console para mais detalhes.');
        } finally {
            setIsLoading(false);
        }
    }, [topic]);

    return (
        <>
            <h1 className="text-3xl font-bold text-white mb-8">Painel Principal</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <DashboardCard title="Receita Total" value="R$ 0,00" change="-" />
                <DashboardCard title="Usuários Ativos" value="0" change="-" />
                <DashboardCard title="Novos Cadastros" value="0" change="-" />
                <DashboardCard title="Tempo Médio de Sessão" value="0 min" change="-" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4">Receita Diária</h2>
                    <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={dailyRevenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#6d28d9" />
                        <XAxis dataKey="name" stroke="#c4b5fd" />
                        <YAxis stroke="#c4b5fd" />
                        <Tooltip contentStyle={{ backgroundColor: '#2e1065', border: '1px solid #4c1d95' }} />
                        <Legend />
                        <Line type="monotone" dataKey="receita" stroke="#facc15" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4">Novos Usuários Mensais</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={userSignupsData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#6d28d9" />
                            <XAxis dataKey="name" stroke="#c4b5fd" />
                            <YAxis stroke="#c4b5fd" />
                            <Tooltip contentStyle={{ backgroundColor: '#2e1065', border: '1px solid #4c1d95' }} />
                            <Legend />
                            <Bar dataKey="usuarios" fill="#facc15" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <ChannelManagement />
                <ScheduleManagement />
            </div>

            <div className="grid grid-cols-1">
                <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4">Gerador de Conteúdo com IA</h2>
                    <p className="text-sm text-gray-400 mb-4">Gere textos de marketing para promoções usando o Gemini.</p>
                    <div className="space-y-4">
                        <input 
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="ex: uma promoção de fim de semana"
                            className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        />
                        <button 
                            onClick={handleGenerate}
                            disabled={isLoading}
                            className="w-full py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover disabled:bg-gray-500 transition-colors"
                        >
                            {isLoading ? 'Gerando...' : 'Gerar Conteúdo'}
                        </button>
                        {generatedContent && (
                            <div className="mt-4 p-4 bg-brand-light-purple rounded-lg max-h-60 overflow-y-auto">
                                <pre className="text-sm text-white whitespace-pre-wrap font-sans">{generatedContent}</pre>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default DashboardView;
