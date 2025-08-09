
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import type { Transaction, PaymentGatewayKey } from '../context/TransactionsContext';
import { TigerIcon } from '../components/icons/TigerIcon';
import { useUserList } from '../hooks/useUserList';
import { usePlans } from '../hooks/usePlans';
import { notificationService } from '../services/notificationService';
import { useSettings } from '../hooks/useSettings';

const PaymentPage: React.FC = () => {
    const { transactionId } = useParams<{ transactionId: string }>();
    const navigate = useNavigate();
    const { getTransactionById, updateTransactionStatus } = useTransactions();
    const { getUserById, updateUser } = useUserList();
    const { getPlanById } = usePlans();
    const { settings } = useSettings();
    
    const [transaction, setTransaction] = useState<Transaction | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (transactionId) {
            const foundTransaction = getTransactionById(transactionId);
            if (foundTransaction && foundTransaction.status === 'Pendente') {
                setTransaction(foundTransaction);
            } else {
                // Redirect if transaction not found or already processed
                navigate('/payment-status?status=error&message=Link de pagamento inválido ou já processado.');
            }
        }
    }, [transactionId, getTransactionById, navigate]);

    const handlePaymentSimulation = (isSuccess: boolean) => {
        if (!transaction) return;
        setIsLoading(true);
        
        setTimeout(() => {
            if (isSuccess) {
                updateTransactionStatus(transaction.id, 'Pago');
                const plan = getPlanById(transaction.planId);
                const user = transaction.userId ? getUserById(transaction.userId) : null;

                // Flow for an existing, logged-in user
                if(user && plan){
                    const provisionalPassword = Math.random().toString(36).slice(-8);
                    const subscriptionEndDate = new Date();
                    // Simple logic: add 30 days for monthly plans, 365 for annual
                    if(plan.price.includes('ano')) {
                        subscriptionEndDate.setDate(subscriptionEndDate.getDate() + 365);
                    } else {
                        subscriptionEndDate.setDate(subscriptionEndDate.getDate() + 30);
                    }

                    // In a real app, the password would be hashed on the server
                    updateUser(transaction.userId!, { // userId is confirmed to exist here
                        password: provisionalPassword,
                        planId: transaction.planId,
                        subscriptionEndDate: subscriptionEndDate.toISOString().split('T')[0]
                    });

                    notificationService.sendSubscriptionConfirmation(user, provisionalPassword);
                    navigate(`/payment-status?status=success&provisionalPassword=${provisionalPassword}`);
                } 
                // Flow for a generic link (no user attached yet)
                else if (plan) {
                    // Just confirm the payment was successful. The user will need to register or log in to claim it.
                    // A real app would have more logic here (e.g., tying payment to a session or email).
                    navigate(`/payment-status?status=success`);
                }
                // Error case if plan or user is somehow missing
                else {
                    updateTransactionStatus(transaction.id, 'Cancelado');
                     navigate(`/payment-status?status=error&message=Plano não encontrado para esta transação.`);
                }
            } else {
                updateTransactionStatus(transaction.id, 'Cancelado');
                navigate(`/payment-status?status=failure`);
            }
             setIsLoading(false);
        }, 1500); // Simulate network delay
    };

    if (!transaction) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-160px)]">
                <p className="text-xl text-gray-400">Carregando informações do pagamento...</p>
            </div>
        );
    }
    
    const gatewayLogos: {[key in PaymentGatewayKey]: string} = {
        'mercadoPago': 'https://logospng.org/download/mercado-pago/logo-mercado-pago-256.png',
        'pagSeguro': 'https://logodownload.org/wp-content/uploads/2020/05/pagseguro-logo-0.png',
        'infinitePay': 'https://www.infinitepay.io/blog/wp-content/uploads/2022/07/logo-infinitepay-para-fundos-claros.png'
    };
    
    const gatewayName = settings.paymentGatewayNames[transaction.gateway] || transaction.gateway;

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-160px)] bg-brand-dark p-4">
            <div className="w-full max-w-md mx-auto bg-brand-purple rounded-2xl shadow-lg shadow-brand-accent/10 p-8 text-center">
                <img src={gatewayLogos[transaction.gateway]} alt={`${gatewayName} logo`} className="h-12 mx-auto mb-4 object-contain bg-white p-2 rounded-md" />
                <p className="text-lg text-gray-300 mb-2">Você está pagando por:</p>
                <h2 className="text-2xl font-bold text-white mb-4">{transaction.description}</h2>
                <p className="text-5xl font-extrabold text-brand-accent mb-8">
                    R$ {transaction.amount.toFixed(2).replace('.', ',')}
                </p>

                <div className="bg-brand-light-purple p-4 rounded-lg mb-6">
                    <p className="font-bold text-white mb-2">Simulação de Pagamento</p>
                    <p className="text-sm text-gray-400">Este é um ambiente de teste. Nenhuma cobrança real será feita.</p>
                </div>
                
                <div className="space-y-4">
                    <button 
                        onClick={() => handlePaymentSimulation(true)}
                        disabled={isLoading}
                        className="w-full py-3 px-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-500"
                    >
                        {isLoading ? 'Processando...' : 'Simular Pagamento Aprovado'}
                    </button>
                    <button 
                        onClick={() => handlePaymentSimulation(false)}
                        disabled={isLoading}
                        className="w-full py-3 px-4 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors disabled:bg-gray-500"
                    >
                         {isLoading ? 'Processando...' : 'Simular Pagamento Recusado'}
                    </button>
                </div>

                <div className="mt-8 flex justify-center items-center gap-2 text-gray-500">
                    <TigerIcon className="h-5 w-5" />
                    <span>Pagamento seguro simulado</span>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
