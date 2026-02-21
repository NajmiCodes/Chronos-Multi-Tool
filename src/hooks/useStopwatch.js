import { useState, useEffect, useCallback, useRef } from 'react';

export const useStopwatch = (initialState) => {
    const [isRunning, setIsRunning] = useState(initialState.isRunning || false);
    const [accumulatedTime, setAccumulatedTime] = useState(initialState.accumulatedTime || 0);
    const [startTimestamp, setStartTimestamp] = useState(initialState.startTimestamp || null);
    const [elapsed, setElapsed] = useState(0);

    const timerRef = useRef(null);

    const calculateElapsed = useCallback(() => {
        if (isRunning && startTimestamp) {
            return accumulatedTime + (Date.now() - startTimestamp);
        }
        return accumulatedTime;
    }, [isRunning, startTimestamp, accumulatedTime]);

    useEffect(() => {
        if (isRunning) {
            const update = () => {
                setElapsed(calculateElapsed());
                timerRef.current = requestAnimationFrame(update);
            };
            timerRef.current = requestAnimationFrame(update);
        } else {
            setElapsed(accumulatedTime);
            if (timerRef.current) cancelAnimationFrame(timerRef.current);
        }
        return () => {
            if (timerRef.current) cancelAnimationFrame(timerRef.current);
        };
    }, [isRunning, calculateElapsed, accumulatedTime]);

    const start = useCallback(() => {
        if (!isRunning) {
            const now = Date.now();
            setStartTimestamp(now);
            setIsRunning(true);
        }
    }, [isRunning]);

    const pause = useCallback(() => {
        if (isRunning) {
            setAccumulatedTime(prev => prev + (Date.now() - startTimestamp));
            setIsRunning(false);
            setStartTimestamp(null);
        }
    }, [isRunning, startTimestamp]);

    const reset = useCallback(() => {
        setIsRunning(false);
        setAccumulatedTime(0);
        setStartTimestamp(null);
        setElapsed(0);
    }, []);

    return {
        elapsed,
        isRunning,
        start,
        pause,
        reset,
        state: { isRunning, accumulatedTime, startTimestamp }
    };
};
