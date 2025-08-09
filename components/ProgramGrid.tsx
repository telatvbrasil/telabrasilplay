import React, { useState, useEffect, useMemo } from 'react';
import { useChannel } from '../hooks/useChannel';
import { useSchedule } from '../hooks/useSchedule';

const timeToMinutes = (time: string) => {
    if (!time || !time.includes(':')) return 0;
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

const weekDays = [
    { key: "Mon", label: "Segunda" },
    { key: "Tue", label: "Terça" },
    { key: "Wed", label: "Quarta" },
    { key: "Thu", label: "Quinta" },
    { key: "Fri", label: "Sexta" },
    { key: "Sat", label: "Sábado" },
    { key: "Sun", label: "Domingo" },
];

// Helper to get day key from a date object, considering a specific timezone
const getDayKeyForDate = (date: Date) => {
    const dayIndex = new Date(date.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })).getDay();
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dayIndex];
};


const ProgramGrid: React.FC = () => {
    const { channels } = useChannel();
    const { programs } = useSchedule();
    const [currentTime, setCurrentTime] = useState(new Date());
    
    // The key for today (e.g., "Mon"), memoized for performance
    const todayDayKey = useMemo(() => getDayKeyForDate(currentTime), [currentTime]);

    // State to hold the currently selected day, initialized to today
    const [selectedDay, setSelectedDay] = useState<string>(todayDayKey);
    
    // Effect to update the view to today's schedule if the day changes while the user is on the page
    useEffect(() => {
        setSelectedDay(todayDayKey);
    }, [todayDayKey]);


    const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0')), []);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);
    
    const currentTimeInMinutes = useMemo(() => {
        const timeString = currentTime.toLocaleTimeString('en-US', { timeZone: 'America/Sao_Paulo', hour12: false, hour: '2-digit', minute: '2-digit'});
        return timeToMinutes(timeString);
    }, [currentTime]);

    const getCurrentTimePosition = () => {
        return (currentTimeInMinutes / (24 * 60)) * 100;
    };

    const getProgramStyle = (startTime: string, endTime: string) => {
        const startMinutes = timeToMinutes(startTime);
        const endMinutes = timeToMinutes(endTime);
        const durationMinutes = endMinutes > startMinutes ? endMinutes - startMinutes : (24*60 - startMinutes) + endMinutes;

        const left = (startMinutes / (24 * 60)) * 100;
        const width = (durationMinutes / (24 * 60)) * 100;

        return {
            left: `${left}%`,
            width: `${width}%`,
            minWidth: '60px'
        };
    };

    return (
        <div className="relative overflow-x-auto">
            {/* Day Selector */}
            <div className="flex justify-center items-center flex-wrap gap-2 my-4 p-2 bg-brand-light-purple/50 rounded-lg">
                {weekDays.map(day => (
                    <button
                        key={day.key}
                        onClick={() => setSelectedDay(day.key)}
                        className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 ${
                            selectedDay === day.key
                                ? 'bg-white text-black shadow-lg font-bold'
                                : 'bg-brand-purple text-white hover:bg-brand-purple/70'
                        }`}
                    >
                        {day.label}
                    </button>
                ))}
            </div>

            {/* Time Ruler */}
            <div className="relative h-10 flex border-b-2 border-brand-light-purple">
                <div className="w-48 flex-shrink-0"></div> {/* Spacer for channel names */}
                {hours.map(hour => (
                    <div key={hour} className="flex-1 text-center text-xs text-gray-400 border-l border-brand-light-purple/50 pt-2">
                        {hour}:00
                    </div>
                ))}
            </div>

            {/* Grid Content */}
            <div className="relative">
                {/* Current Time Indicator - only show if today is selected */}
                {selectedDay === todayDayKey && (
                    <div 
                        className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-20" 
                        style={{ left: `${getCurrentTimePosition()}%` }}
                        title={`Current Time: ${currentTime.toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`}
                    >
                         <div className="absolute -top-2 -ml-1 w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                )}

                {channels.map((channel) => (
                    <div key={channel.name} className="flex h-24 border-b border-brand-light-purple">
                        <div className="w-48 flex-shrink-0 bg-brand-light-purple p-2 flex items-center justify-center font-bold text-center">
                            {channel.name}
                        </div>
                        <div className="relative flex-1 bg-brand-purple/50">
                            {programs
                                .filter(p => p.channelName === channel.name && p.days.includes(selectedDay))
                                .map(program => {
                                    const startMinutes = timeToMinutes(program.startTime);
                                    const endMinutes = timeToMinutes(program.endTime);
                                    const isCurrent = selectedDay === todayDayKey && 
                                                      currentTimeInMinutes >= startMinutes && 
                                                      currentTimeInMinutes < endMinutes;
                                    
                                    return (
                                        <div
                                            key={program.id}
                                            className={`absolute top-2 bottom-2 rounded-md p-2 text-xs overflow-hidden flex flex-col justify-center transition-colors duration-300 ease-in-out
                                                ${isCurrent 
                                                    ? 'bg-white text-black shadow-2xl z-10' 
                                                    : 'bg-brand-accent/80 text-black'
                                                }`}
                                            style={getProgramStyle(program.startTime, program.endTime)}
                                            title={`${program.title} (${program.startTime} - ${program.endTime})`}
                                        >
                                            <p className={`font-bold truncate ${isCurrent ? 'text-gray-800' : ''}`}>{program.title}</p>
                                            <p className={`truncate ${isCurrent ? 'text-gray-600' : ''}`}>{program.startTime} - {program.endTime}</p>
                                        </div>
                                    );
                                })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProgramGrid;