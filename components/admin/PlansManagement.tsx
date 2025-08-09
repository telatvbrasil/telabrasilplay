
import React, { useState } from 'react';
import { usePlans } from '../../hooks/usePlans';
import type { Plan } from '../../context/PlansContext';

const PlansManagement: React.FC = () => {
    const { plans, addPlan, updatePlan, deletePlan } = usePlans();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

    const emptyFormState = { name: '', price: '', benefits: '', buttonLink: '', isHighlighted: false };
    const [formData, setFormData] = useState({ ...emptyFormState });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        setFormData(prev => ({
            ...prev,
            [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value
        }));
    };
    
    const resetForm = () => {
        setFormData({ ...emptyFormState });
        setEditingPlan(null);
        setIsFormVisible(false);
    };

    const handleEdit = (plan: Plan) => {
        setEditingPlan(plan);
        setFormData({
            name: plan.name,
            price: plan.price,
            benefits: plan.benefits.join('\n'),
            buttonLink: plan.buttonLink,
            isHighlighted: plan.isHighlighted,
        });
        setIsFormVisible(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const planData = {
            ...formData,
            benefits: formData.benefits.split('\n').filter(b => b.trim() !== ''),
        };

        if (editingPlan) {
            updatePlan({ ...planData, id: editingPlan.id });
        } else {
            addPlan(planData);
        }
        resetForm();
    };

    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Gerenciar Planos</h2>
                <button
                    onClick={() => { setIsFormVisible(!isFormVisible); setEditingPlan(null); resetForm(); }}
                    className="py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors"
                >
                    {isFormVisible && !editingPlan ? 'Cancelar' : 'Adicionar Plano'}
                </button>
            </div>

            {isFormVisible && (
                 <form onSubmit={handleSubmit} className="space-y-4 mb-6 bg-brand-light-purple/50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold">{editingPlan ? 'Editando Plano' : 'Novo Plano'}</h3>
                    <input type="text" name="name" placeholder="Nome do Plano" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                    <input type="text" name="price" placeholder="Preço (ex: R$ 29,90/mês)" value={formData.price} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                    <textarea name="benefits" placeholder="Benefícios (um por linha)" value={formData.benefits} onChange={handleInputChange} rows={4} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                    <input type="text" name="buttonLink" placeholder="Link do botão 'Aderir'" value={formData.buttonLink} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white" required/>
                    <label className="flex items-center gap-2 text-white">
                        <input type="checkbox" name="isHighlighted" checked={formData.isHighlighted} onChange={handleInputChange} className="h-4 w-4 rounded bg-brand-light-purple text-brand-accent focus:ring-brand-accent" />
                        Marcar como destaque
                    </label>
                    <div className="flex gap-4">
                        <button type="submit" className="flex-1 py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover">Salvar</button>
                        {editingPlan && <button type="button" onClick={resetForm} className="flex-1 py-2 px-4 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600">Cancelar Edição</button>}
                    </div>
                 </form>
            )}

            <div className="space-y-2">
                {plans.map(plan => (
                    <div key={plan.id} className="bg-brand-light-purple/50 p-3 rounded-lg flex justify-between items-center">
                        <div>
                            <p className="font-bold text-white">{plan.name} {plan.isHighlighted && <span className="text-xs text-brand-accent">(Destaque)</span>}</p>
                            <p className="text-sm text-gray-300">{plan.price}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(plan)} className="text-xs py-1 px-2 bg-blue-500 rounded">Editar</button>
                            <button onClick={() => deletePlan(plan.id)} className="text-xs py-1 px-2 bg-red-500 rounded">Excluir</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlansManagement;
