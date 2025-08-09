
import React from 'react';
import { usePlans } from '../hooks/usePlans';
import PlanCard from './PlanCard';

const PlansSection: React.FC = () => {
    const { plans } = usePlans();

    return (
        <div className="py-16 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white sm:text-4xl">Escolha o Plano Perfeito para Você</h2>
                    <p className="mt-4 text-lg text-gray-400">Assista sem limites. Cancele quando quiser.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-auto items-start">
                    {plans.map(plan => (
                        <PlanCard key={plan.id} plan={plan} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlansSection;
