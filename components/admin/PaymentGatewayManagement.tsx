
import React, { useState, useEffect } from 'react';
import { useTransactions } from '../../hooks/useTransactions';
import type { PaymentGatewayKey, Transaction, TransactionStatus } from '../../context/TransactionsContext';
import { usePlans } from '../../hooks/usePlans';
import { PlusIcon } from '../icons/AdminIcons';
import { CloseIcon } from '../icons/CloseIcon';
import { useSettings } from '../../hooks/useSettings';

const PaymentGatewayManagement: React.FC = () => {
    const { transactions, addTransaction, updateTransactionStatus } = useTransactions();
    const { plans } = usePlans();
    const { settings } = useSettings();
    const [activeTab, setActiveTab] = useState('generate');
    
    // Form state for generating a link
    const [selectedPlanId, setSelectedPlanId] = useState<string>('');
    const [gateway, setGateway] = useState<PaymentGatewayKey>('mercadoPago');
    const [generatedLink, setGeneratedLink] = useState('');

    const [isAddGatewayModalOpen, setIsAddGatewayModalOpen] = useState(false);
    const [newGatewayName, setNewGatewayName] = useState('');

    useEffect(() => {
        if (plans.length > 0 && !selectedPlanId) {
            setSelectedPlanId(plans[0].id);
        }
    }, [plans, selectedPlanId]);

    const handleAddNewGateway = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Demonstração: O novo gateway "${newGatewayName}" seria adicionado aqui. Esta funcionalidade requer implementação de backend.`);
        setIsAddGatewayModalOpen(false);
        setNewGatewayName('');
    };
    
    const handleGenerateLink = (e: React.FormEvent) => {
        e.preventDefault();
        const selectedPlan = plans.find(p => p.id === selectedPlanId);
       
        if (!selectedPlan) {
            alert('Por favor, selecione um plano válido.');
            return;
        }

        // Extract numeric value from price string like "R$ 49,90/mês"
        const numericAmount = parseFloat(selectedPlan.price.replace(/[^0-9,.]/g, '').replace(',', '.'));
        
        if (isNaN(numericAmount) || numericAmount <= 0) {
            alert('O plano selecionado não tem um preço válido.');
            return;
        }

        const newTransaction = addTransaction({ 
            planId: selectedPlan.id,
            description: `Assinatura do Plano: ${selectedPlan.name}`, 
            amount: numericAmount, 
            gateway 
        });
        const link = `${window.location.origin}${window.location.pathname}#/pay/${newTransaction.id}`;
        setGeneratedLink(link);
    };
    
    const getStatusClass = (status: TransactionStatus) => {
        switch (status) {
            case 'Pago': return 'bg-green-500/20 text-green-400';
            case 'Cancelado': return 'bg-red-500/20 text-red-400';
            case 'Pendente': return 'bg-yellow-500/20 text-yellow-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-white">Gateway de Pagamento</h1>
                <button 
                    onClick={() => setIsAddGatewayModalOpen(true)}
                    className="flex items-center gap-2 py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>Adicionar Novo Banco</span>
                </button>
            </div>
            <div className="flex border-b border-brand-light-purple mb-6">
                <button onClick={() => setActiveTab('generate')} className={`px-4 py-2 text-lg font-medium ${activeTab === 'generate' ? 'text-brand-accent border-b-2 border-brand-accent' : 'text-gray-400'}`}>
                    Gerar Link
                </button>
                <button onClick={() => setActiveTab('transactions')} className={`px-4 py-2 text-lg font-medium ${activeTab === 'transactions' ? 'text-brand-accent border-b-2 border-brand-accent' : 'text-gray-400'}`}>
                    Transações
                </button>
            </div>

            {activeTab === 'generate' && (
                <div className="bg-brand-light-purple/50 p-6 rounded-lg">
                    <h2 className="text-xl font-semibold text-white mb-4">Gerar Novo Link de Pagamento</h2>
                    <form onSubmit={handleGenerateLink} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Selecione o Plano</label>
                            <select value={selectedPlanId} onChange={e => setSelectedPlanId(e.target.value)} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                                {plans.map(plan => (
                                    <option key={plan.id} value={plan.id}>{plan.name} ({plan.price})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Selecione o Gateway</label>
                            <select value={gateway} onChange={e => setGateway(e.target.value as PaymentGatewayKey)} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white">
                                <option value="mercadoPago">{settings.paymentGatewayNames.mercadoPago}</option>
                                <option value="pagSeguro">{settings.paymentGatewayNames.pagSeguro}</option>
                                <option value="infinitePay">{settings.paymentGatewayNames.infinitePay}</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">Gerar Link</button>
                    </form>
                    {generatedLink && (
                        <div className="mt-6 p-4 bg-brand-dark rounded-lg">
                            <p className="text-white">Link Gerado:</p>
                            <input type="text" readOnly value={generatedLink} className="w-full mt-2 p-2 bg-brand-purple text-brand-accent rounded" onClick={(e) => (e.target as HTMLInputElement).select()} />
                        </div>
                    )}
                </div>
            )}
            
            {activeTab === 'transactions' && (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-400">
                        <thead className="text-xs text-gray-300 uppercase bg-brand-light-purple/50">
                            <tr>
                                <th className="px-6 py-3">Descrição</th>
                                <th className="px-6 py-3">Usuário</th>
                                <th className="px-6 py-3">Valor</th>
                                <th className="px-6 py-3">Gateway</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Data</th>
                                <th className="px-6 py-3">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(t => (
                                <tr key={t.id} className="border-b border-brand-purple hover:bg-brand-light-purple/50">
                                    <td className="px-6 py-4 text-white font-medium">{t.description}</td>
                                    <td className="px-6 py-4">{t.userId || 'N/A'}</td>
                                    <td className="px-6 py-4">R$ {t.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">{settings.paymentGatewayNames[t.gateway] || t.gateway}</td>
                                    <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(t.status)}`}>{t.status}</span></td>
                                    <td className="px-6 py-4">{new Date(t.createdAt).toLocaleString('pt-BR')}</td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <button onClick={() => updateTransactionStatus(t.id, 'Pago')} className="text-xs py-1 px-2 bg-green-500 rounded disabled:opacity-50" disabled={t.status === 'Pago'}>Pagar</button>
                                        <button onClick={() => updateTransactionStatus(t.id, 'Cancelado')} className="text-xs py-1 px-2 bg-red-500 rounded disabled:opacity-50" disabled={t.status === 'Cancelado'}>Cancelar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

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

export default PaymentGatewayManagement;
