
import React from 'react';
import { useIptvUser } from '../../../hooks/useIptvUser';
import DashboardCard from '../../DashboardCard';

const StatisticsView: React.FC = () => {
    const { iptvUsers } = useIptvUser();
    
    const activeUsers = React.useMemo(() => {
        const today = new Date();
        today.setHours(0,0,0,0);
        return iptvUsers.filter(u => new Date(u.accessEndDate) >= today).length;
    }, [iptvUsers]);

    const onlineUsers = React.useMemo(() => {
        // Simulate a random number of online users, up to the number of active users
        return Math.floor(Math.random() * (activeUsers + 1));
    }, [activeUsers]);

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4">Visão Geral do Serviço</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard title="Total de Usuários" value={iptvUsers.length.toString()} change={`${activeUsers} ativos`} />
                <DashboardCard title="Usuários Online" value={onlineUsers.toString()} change="agora" />
                <DashboardCard title="Novos Assinantes" value="5" change="últimos 7 dias" />
                <DashboardCard title="Assinaturas Expirando" value="2" change="próximos 7 dias" />
            </div>
        </div>
    );
};

export default StatisticsView;
