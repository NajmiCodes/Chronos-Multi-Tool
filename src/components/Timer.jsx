import React, { useState, useEffect, useRef } from 'react';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils/formatTime';

const Timer = ({ id, name, onUpdate, onDelete, initialState }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState(name);
    const [inputTime, setInputTime] = useState({ h: '00', m: '00', s: '00' });
    const [showInput, setShowInput] = useState(!initialState.remainingTime && !initialState.isRunning);

    const audioRef = useRef(null);

    const onFinish = () => {
        if (audioRef.current) {
            audioRef.current.play();
        }
        // Visual notification could be added here
        alert(`Timer "${name || 'Timer'}" finished!`);
    };

    const { remainingTime, isRunning, start, pause, reset, state } = useTimer(initialState, onFinish);

    useEffect(() => {
        onUpdate(id, { name, ...state });
    }, [state, name, id]);

    const handleStart = () => {
        if (showInput) {
            const ms = (parseInt(inputTime.h) * 3600 + parseInt(inputTime.m) * 60 + parseInt(inputTime.s)) * 1000;
            if (ms > 0) {
                start(ms);
                setShowInput(false);
            }
        } else {
            start();
        }
    };

    const handleReset = () => {
        reset(0);
        setShowInput(true);
    };

    const { hours, minutes, seconds } = formatTime(remainingTime);

    return (
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 hover:border-purple-500 transition-all duration-300 group">
            <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" />

            <div className="flex justify-between items-start mb-4">
                {isEditing ? (
                    <input
                        autoFocus
                        className="bg-slate-700 text-white px-2 py-1 rounded border border-purple-500 focus:outline-none w-full mr-2"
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
                        {name || 'Timer'}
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

            <div className="flex justify-center items-center h-24 mb-4">
                {showInput ? (
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            maxLength="2"
                            className="w-16 bg-slate-900 text-3xl font-mono text-center text-white rounded-lg border border-slate-700 py-2 focus:border-purple-500 outline-none"
                            value={inputTime.h}
                            onChange={(e) => setInputTime({ ...inputTime, h: e.target.value.replace(/\D/g, '').slice(0, 2) })}
                            placeholder="HH"
                        />
                        <span className="text-slate-500 text-2xl">:</span>
                        <input
                            type="text"
                            maxLength="2"
                            className="w-16 bg-slate-900 text-3xl font-mono text-center text-white rounded-lg border border-slate-700 py-2 focus:border-purple-500 outline-none"
                            value={inputTime.m}
                            onChange={(e) => setInputTime({ ...inputTime, m: e.target.value.replace(/\D/g, '').slice(0, 2) })}
                            placeholder="MM"
                        />
                        <span className="text-slate-500 text-2xl">:</span>
                        <input
                            type="text"
                            maxLength="2"
                            className="w-16 bg-slate-900 text-3xl font-mono text-center text-white rounded-lg border border-slate-700 py-2 focus:border-purple-500 outline-none"
                            value={inputTime.s}
                            onChange={(e) => setInputTime({ ...inputTime, s: e.target.value.replace(/\D/g, '').slice(0, 2) })}
                            placeholder="SS"
                        />
                    </div>
                ) : (
                    <div className="flex justify-center items-baseline space-x-1">
                        <span className="text-5xl font-mono font-bold text-white tabular-nums">{hours}</span>
                        <span className="text-2xl text-slate-500">:</span>
                        <span className="text-5xl font-mono font-bold text-white tabular-nums">{minutes}</span>
                        <span className="text-2xl text-slate-500">:</span>
                        <span className="text-5xl font-mono font-bold text-white tabular-nums">{seconds}</span>
                    </div>
                )}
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
                        onClick={handleStart}
                        className="bg-purple-500/10 hover:bg-purple-500 text-purple-500 hover:text-white border border-purple-500/50 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Start
                    </button>
                )}
                <button
                    onClick={handleReset}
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

export default Timer;
