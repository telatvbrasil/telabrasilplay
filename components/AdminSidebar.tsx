
import React from 'react';
import { Link } from 'react-router-dom';
import { TigerIcon } from './icons/TigerIcon';
import { ChartBarIcon, UsersIcon, CogIcon, NewspaperIcon, TagIcon, CreditCardIcon, TvIcon, PaintBrushIcon, EnvelopeIcon } from './icons/AdminIcons';

interface AdminSidebarProps {
    setActiveView: (view: string) => void;
    activeView: string;
    isOpen: boolean;
    onClose: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ setActiveView, activeView, isOpen, onClose }) => {
  const baseClasses = "flex items-center px-6 py-3 transition-colors w-full text-left";
  const activeClasses = "text-white bg-brand-light-purple";
  const inactiveClasses = "hover:bg-brand-light-purple";
  
  const handleItemClick = (view: string) => {
    setActiveView(view);
    onClose(); // Close sidebar after selection on mobile
  };

  const sidebarClasses = `
    bg-brand-purple text-gray-300 flex-shrink-0 flex flex-col
    fixed inset-y-0 left-0 w-64 z-50
    transform transition-transform duration-300 ease-in-out
    md:relative md:translate-x-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;
  
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={onClose} aria-hidden="true"></div>}
      <aside className={sidebarClasses}>
        <div className="p-6">
          <Link to="/" className="flex items-center space-x-2 text-white">
            <TigerIcon className="h-8 w-8 text-brand-accent" />
            <span className="text-xl font-bold">Fortune<span className="text-brand-accent">Admin</span></span>
          </Link>
        </div>
        <nav className="mt-6 flex-grow overflow-y-auto">
          <ul>
            <li>
              <button onClick={() => handleItemClick('dashboard')} className={`${baseClasses} ${activeView === 'dashboard' ? activeClasses : inactiveClasses}`}>
                <ChartBarIcon className="h-6 w-6 mr-3" />
                <span>Painel</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('iptv')} className={`${baseClasses} ${activeView === 'iptv' ? activeClasses : inactiveClasses}`}>
                <TvIcon className="h-6 w-6 mr-3" />
                <span>Gerenciamento IPTV</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('customHome')} className={`${baseClasses} ${activeView === 'customHome' ? activeClasses : inactiveClasses}`}>
                <PaintBrushIcon className="h-6 w-6 mr-3" />
                <span>Seção Customizada</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('news')} className={`${baseClasses} ${activeView === 'news' ? activeClasses : inactiveClasses}`}>
                <NewspaperIcon className="h-6 w-6 mr-3" />
                <span>Gerenciar Novidades</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('plans')} className={`${baseClasses} ${activeView === 'plans' ? activeClasses : inactiveClasses}`}>
                <TagIcon className="h-6 w-6 mr-3" />
                <span>Gerenciar Planos</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('paymentGateway')} className={`${baseClasses} ${activeView === 'paymentGateway' ? activeClasses : inactiveClasses}`}>
                <CreditCardIcon className="h-6 w-6 mr-3" />
                <span>Gateway de Pagamento</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('emailSettings')} className={`${baseClasses} ${activeView === 'emailSettings' ? activeClasses : inactiveClasses}`}>
                <EnvelopeIcon className="h-6 w-6 mr-3" />
                <span>Configurações de E-mail</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('users')} className={`${baseClasses} ${activeView === 'users' ? activeClasses : inactiveClasses}`}>
                <UsersIcon className="h-6 w-6 mr-3" />
                <span>Gerenciar Usuários</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleItemClick('settings')} className={`${baseClasses} ${activeView === 'settings' ? activeClasses : inactiveClasses}`}>
                <CogIcon className="h-6 w-6 mr-3" />
                <span>Configurações Gerais</span>
              </button>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default AdminSidebar;