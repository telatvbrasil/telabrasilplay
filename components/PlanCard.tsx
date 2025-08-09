import React from 'react';
import type { Plan } from '../context/PlansContext';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useUserList } from '../hooks/useUserList';
import { useTransactions } from '../hooks/useTransactions';

interface PlanCardProps {
  plan: Plan;
}

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);


const PlanCard: React.FC<PlanCardProps> = ({ plan }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { users } = useUserList();
  const { addTransaction } = useTransactions();
  
  const cardClasses = `relative bg-brand-purple rounded-xl shadow-lg p-8 flex flex-col transition-all duration-300 ease-in-out transform hover:-translate-y-2 ${plan.isHighlighted ? 'border-2 border-brand-accent scale-105' : 'border-2 border-transparent'}`;

  const handleSubscription = () => {
    // If user is not logged in, redirect them to login first
    if (!user) {
        navigate('/login');
        return;
    }
    
    // Find the full user object from the user list
    const platformUser = users.find(u => u.username === user.username);
    if (!platformUser) {
        alert("Erro: usuário não encontrado. Por favor, faça login novamente.");
        navigate('/login'); // Force re-login if user context is mismatched
        return;
    }

    // Extract numeric amount from price string
    const numericAmount = parseFloat(plan.price.replace(/[^0-9,.]/g, '').replace(',', '.'));
    if (isNaN(numericAmount)) {
        alert('O plano selecionado não tem um preço válido.');
        return;
    }

    // Create a new transaction
    const newTransaction = addTransaction({
        userId: platformUser.id,
        planId: plan.id,
        description: `Assinatura do Plano: ${plan.name}`,
        amount: numericAmount,
        gateway: 'mercadoPago' // Default gateway for this simulation
    });

    // Navigate to the payment page for this transaction
    navigate(`/pay/${newTransaction.id}`);
  };

  return (
    <div className={cardClasses}>
      {plan.isHighlighted && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-black text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Mais Popular
        </div>
      )}
      <h3 className="text-2xl font-bold text-white text-center">{plan.name}</h3>
      <p className="text-4xl font-extrabold text-brand-accent text-center my-6">{plan.price.split('/')[0]}<span className="text-lg font-medium text-gray-400">/{plan.price.split('/')[1] || ''}</span></p>
      
      <ul className="space-y-4 text-gray-300 mb-8 flex-grow">
        {plan.benefits.map((benefit, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="h-5 w-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleSubscription}
        className={`w-full text-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium transition-colors ${plan.isHighlighted ? 'bg-brand-accent text-black hover:bg-brand-accent-hover' : 'bg-brand-light-purple text-white hover:bg-brand-purple/70'}`}
      >
        Aderir
      </button>
    </div>
  );
};

export default PlanCard;