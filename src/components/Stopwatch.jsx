import React, { useState, useEffect } from 'react';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatTime } from '../utils/formatTime';

const Stopwatch = ({ id, name, onUpdate, onDelete, initialState }) => {
    const { elapsed, isRunning, start, pause, reset, state } = useStopwatch(initialState);
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState(name);

    useEffect(() => {
        onUpdate(id, { name, ...state });
    }, [state, name, id]);

    const { hours, minutes, seconds, ms } = formatTime(elapsed);

    return (
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
                {isEditing ? (
                    <input
                        autoFocus
                        className="bg-slate-700 text-white px-2 py-1 rounded border border-blue-500 focus:outline-none w-full mr-2"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        onBlur={() => {
                            setIsEditing(false);
                            onUpdate(id, { name: newName });
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                setIsEditing(false);
                                onUpdate(id, { name: newName });
                            }
                        }}
                    />
                ) : (
                    <h3
                        className="text-slate-300 font-semibold text-lg cursor-pointer hover:text-white"
                        onClick={() => setIsEditing(true)}
                    >
                        {name || 'Stopwatch'}
                    </h3>
                )}
                <button
                    onClick={() => onDelete(id)}
                    className="text-slate-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>

            <div className="flex justify-center items-baseline space-x-1 mb-8">
                <span className="text-5xl font-mono font-bold text-white tabular-nums">{hours}</span>
                <span className="text-2xl text-slate-500">:</span>
                <span className="text-5xl font-mono font-bold text-white tabular-nums">{minutes}</span>
                <span className="text-2xl text-slate-500">:</span>
                <span className="text-5xl font-mono font-bold text-white tabular-nums">{seconds}</span>
                <span className="text-2xl text-blue-500 ml-2 tabular-nums">.{ms}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {isRunning ? (
                    <button
                        onClick={pause}
                        className="bg-amber-500/10 hover:bg-amber-500 text-amber-500 hover:text-white border border-amber-500/50 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Pause
                    </button>
                ) : (
                    <button
                        onClick={start}
                        className="bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white border border-emerald-500/50 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Start
                    </button>
                )}
                <button
                    onClick={reset}
                    className="bg-slate-700/50 hover:bg-slate-600 text-slate-300 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 border border-slate-600"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Stopwatch;
