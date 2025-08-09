
import React, { useState, useMemo } from 'react';
import { useSchedule } from '../hooks/useSchedule';
import { useChannel } from '../hooks/useChannel';
import type { Program } from '../context/ScheduleContext';

const weekDays = [
    { key: "Mon", label: "Seg" },
    { key: "Tue", label: "Ter" },
    { key: "Wed", label: "Qua" },
    { key: "Thu", label: "Qui" },
    { key: "Fri", label: "Sex" },
    { key: "Sat", label: "Sáb" },
    { key: "Sun", label: "Dom" },
];

const ScheduleManagement: React.FC = () => {
    const { programs, addProgram, deleteProgram } = useSchedule();
    const { channels } = useChannel();
    const [showForm, setShowForm] = useState(false);
    const [newProgram, setNewProgram] = useState<Omit<Program, 'id'>>({
        channelName: channels[0]?.name || '',
        title: '',
        startTime: '12:00',
        endTime: '13:00',
        days: []
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setNewProgram({ ...newProgram, [e.target.name]: e.target.value });
    };

    const handleDayChange = (dayKey: string) => {
        const currentDays = newProgram.days;
        const newDays = currentDays.includes(dayKey)
            ? currentDays.filter(d => d !== dayKey)
            : [...currentDays, dayKey];
        setNewProgram({ ...newProgram, days: newDays });
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProgram.title || !newProgram.channelName || newProgram.days.length === 0) {
            alert('Por favor, preencha todos os campos e selecione pelo menos um dia.');
            return;
        }
        addProgram(newProgram);
        setShowForm(false);
        // Reset form
        setNewProgram({
            channelName: channels[0]?.name || '',
            title: '',
            startTime: '12:00',
            endTime: '13:00',
            days: []
        });
    };

    const groupedPrograms = useMemo(() => {
        const sortedPrograms = [...programs].sort((a,b) => a.startTime.localeCompare(b.startTime));
        return sortedPrograms.reduce((acc, program) => {
            const { channelName } = program;
            if (!acc[channelName]) {
                acc[channelName] = [];
            }
            acc[channelName].push(program);
            return acc;
        }, {} as Record<string, Program[]>);
    }, [programs]);

    const channelOrder = useMemo(() => channels.map(c => c.name), [channels]);

    const sortedChannelNames = useMemo(() => {
        const programChannels = Object.keys(groupedPrograms);
        const ordered = channelOrder.filter(name => programChannels.includes(name));
        const unordered = programChannels.filter(name => !channelOrder.includes(name));
        return [...ordered, ...unordered];
    }, [groupedPrograms, channelOrder]);
    
    return (
        <div className="bg-brand-purple p-6 rounded-lg shadow-lg h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Gerenciamento da Programação</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors text-2xl leading-none"
                >
                    {showForm ? '-' : '+'}
                </button>
            </div>
            
            {showForm && (
                <form onSubmit={handleSubmit} className="space-y-4 mb-4 bg-brand-light-purple/50 p-4 rounded-lg">
                    <select name="channelName" value={newProgram.channelName} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent">
                        {channels.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                    <input type="text" name="title" placeholder="Nome do Programa" value={newProgram.title} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                    <div className="flex gap-4">
                        <input type="time" name="startTime" value={newProgram.startTime} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                        <input type="time" name="endTime" value={newProgram.endTime} onChange={handleInputChange} className="w-full px-3 py-2 bg-brand-light-purple border border-brand-purple rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {weekDays.map(day => (
                            <label key={day.key} className={`cursor-pointer px-3 py-1 rounded-full text-sm font-medium ${newProgram.days.includes(day.key) ? 'bg-brand-accent text-black' : 'bg-brand-light-purple text-white'}`}>
                                <input type="checkbox" className="sr-only" onChange={() => handleDayChange(day.key)} checked={newProgram.days.includes(day.key)} />
                                {day.label}
                            </label>
                        ))}
                    </div>
                    <button type="submit" className="w-full py-2 px-4 bg-brand-accent text-black font-semibold rounded-lg hover:bg-brand-accent-hover transition-colors">Adicionar Programa</button>
                </form>
            )}

            <div className="flex-grow overflow-y-auto pr-2">
                {programs.length > 0 ? (
                    sortedChannelNames.map(channelName => (
                        <div key={channelName} className="mb-4">
                            <h3 className="text-md font-bold text-brand-accent mb-2 border-b border-brand-light-purple/50 pb-1">{channelName}</h3>
                            <ul className="space-y-2">
                                {groupedPrograms[channelName].map(p => (
                                    <li key={p.id} className="bg-brand-light-purple/50 p-3 rounded-lg flex justify-between items-center text-sm">
                                       <div>
                                            <p className="font-bold text-white">{p.title}</p>
                                            <p className="text-gray-400">{p.startTime} - {p.endTime} | {p.days.join(', ')}</p>
                                       </div>
                                        <button onClick={() => deleteProgram(p.id)} className="text-red-500 hover:text-red-400 font-bold text-lg">&times;</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))
                ) : <p className="text-gray-400 text-center">Nenhum programa agendado.</p>}
            </div>
        </div>
    );
};

export default ScheduleManagement;