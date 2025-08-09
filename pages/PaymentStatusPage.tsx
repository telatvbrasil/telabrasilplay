
import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const SuccessIcon = () => (
    <svg className="h-24 w-24 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const FailureIcon = () => (
    <svg className="h-24 w-24 text-red-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ErrorIcon = () => (
     <svg className="h-24 w-24 text-yellow-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);


const PaymentStatusPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const status = searchParams.get('status');
    const message = searchParams.get('message');
    const provisionalPassword = searchParams.get('provisionalPassword');

    let content = {
        icon: <ErrorIcon />,
        title: 'Ocorreu um Erro',
        text: message || 'Não foi possível processar sua solicitação. Por favor, tente novamente.',
        bgColor: 'bg-yellow-500',
        extraInfo: null,
    };

    if (status === 'success') {
        content = {
            icon: <SuccessIcon />,
            title: 'Pagamento Aprovado!',
            text: 'Sua transação foi concluída com sucesso. Um e-mail com seus dados de acesso foi enviado (simulação).',
            bgColor: 'bg-green-500',
            extraInfo: provisionalPassword ? (
                <div className="mt-4 text-left bg-brand-dark p-4 rounded-lg">
                    <p className="text-gray-300 text-sm">Sua senha provisória é:</p>
                    <p className="text-2xl font-mono text-brand-accent tracking-widest bg-brand-light-purple p-2 rounded mt-1 text-center">{provisionalPassword}</p>
                    <p className="text-gray-400 text-xs mt-2">Guarde esta senha e use-a para fazer login. Recomendamos alterá-la após o primeiro acesso.</p>
                </div>
            ) : null
        };
    } else if (status === 'failure') {
        content = {
            icon: <FailureIcon />,
            title: 'Pagamento Recusado',
            text: 'Não foi possível processar seu pagamento. Por favor, verifique seus dados ou tente outro método.',
            bgColor: 'bg-red-500',
            extraInfo: null,
        };
    }

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-160px)] bg-brand-dark p-4">
            <div className="w-full max-w-lg mx-auto bg-brand-purple rounded-2xl shadow-lg p-8 text-center">
                <div className="mb-6">{content.icon}</div>
                <h1 className="text-4xl font-bold text-white mb-4">{content.title}</h1>
                <p className="text-lg text-gray-300 mb-6">{content.text}</p>
                {content.extraInfo}
                <Link to="/" className="inline-block mt-8 py-3 px-8 bg-brand-accent text-black font-bold rounded-lg hover:bg-brand-accent-hover transition-colors">
                    Voltar para a Página Inicial
                </Link>
            </div>
        </div>
    );
};

export default PaymentStatusPage;
