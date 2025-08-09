
import React, { useState } from 'react';
import StatisticsView from './iptv/StatisticsView';
import IptvCustomizationManagement from './iptv/IptvCustomizationManagement';
import MediaContentManagement from './iptv/MediaContentManagement';

type IptvView = 'stats' | 'content' | 'customization';

const IptvManagement: React.FC = () => {
    const [activeView, setActiveView] = useState<IptvView>('stats');
    
    const renderActiveView = () => {
        switch (activeView) {
            case 'stats':
                return <StatisticsView />;
            case 'content':
                return <MediaContentManagement />;
            case 'customization':
                return <IptvCustomizationManagement />;
            default:
                return <StatisticsView />;
        }
    };

    const navButtonClass = (view: IptvView) => 
        `px-4 py-2 font-medium transition-colors duration-200 focus:outline-none text-sm sm:text-base ${
            activeView === view
            ? 'border-b-2 border-brand-accent text-brand-accent'
            : 'text-gray-400 hover:text-white'
        }`;

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">Gerenciamento Telabrasil play</h1>
            
            <div className="flex flex-wrap border-b border-brand-purple/50 mb-8">
                <button onClick={() => setActiveView('stats')} className={navButtonClass('stats')}>Visão Geral</button>
                <button onClick={() => setActiveView('content')} className={navButtonClass('content')}>Conteúdo</button>
                <button onClick={() => setActiveView('customization')} className={navButtonClass('customization')}>Personalização</button>
            </div>

            <div className="bg-brand-purple p-0 sm:p-6 rounded-lg shadow-lg">
                {renderActiveView()}
            </div>
        </div>
    );
};

export default IptvManagement;
