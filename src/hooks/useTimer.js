import { useState, useEffect, useCallback, useRef } from 'react';

export const useTimer = (initialState, onFinish) => {
    const [isRunning, setIsRunning] = useState(initialState.isRunning || false);
    const [remainingTime, setRemainingTime] = useState(initialState.remainingTime || 0);
    const [targetEndTimestamp, setTargetEndTimestamp] = useState(initialState.targetEndTimestamp || null);

    const timerRef = useRef(null);

    const calculateRemaining = useCallback(() => {
        if (isRunning && targetEndTimestamp) {
            const remaining = targetEndTimestamp - Date.now();
            return Math.max(0, remaining);
        }
        return remainingTime;
    }, [isRunning, targetEndTimestamp, remainingTime]);

    useEffect(() => {
        if (isRunning) {
            const update = () => {
                const remaining = calculateRemaining();
                setRemainingTime(remaining);

                if (remaining <= 0) {
                    setIsRunning(false);
                    setTargetEndTimestamp(null);
                    if (onFinish) onFinish();
                    if (timerRef.current) cancelAnimationFrame(timerRef.current);
                } else {
                    timerRef.current = requestAnimationFrame(update);
                }
            };
            timerRef.current = requestAnimationFrame(update);
        } else {
            if (timerRef.current) cancelAnimationFrame(timerRef.current);
        }
        return () => {
            if (timerRef.current) cancelAnimationFrame(timerRef.current);
        };
    }, [isRunning, calculateRemaining, onFinish]);

    const start = useCallback((durationMs) => {
        if (!isRunning) {
            const timeToUse = durationMs !== undefined ? durationMs : remainingTime;
            if (timeToUse <= 0) return;

            const target = Date.now() + timeToUse;
            setTargetEndTimestamp(target);
            setIsRunning(true);
            setRemainingTime(timeToUse);
        }
    }, [isRunning, remainingTime]);

    const pause = useCallback(() => {
        if (isRunning) {
            setRemainingTime(targetEndTimestamp - Date.now());
            setIsRunning(false);
            setTargetEndTimestamp(null);
        }
    }, [isRunning, targetEndTimestamp]);

    const reset = useCallback((initialDuration) => {
        setIsRunning(false);
        setTargetEndTimestamp(null);
        setRemainingTime(initialDuration || 0);
    }, []);

    return {
        remainingTime,
        isRunning,
        start,
        pause,
        reset,
        state: { isRunning, remainingTime, targetEndTimestamp }
    };
};
