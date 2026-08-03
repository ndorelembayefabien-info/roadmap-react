import { useState } from 'react';

interface UseCounterReturn {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
    setCount: (value: number) => void;
}

export function useCounter(initialValue: number = 0, step: number = 1): UseCounterReturn {
    const [count, setCount] = useState<number>(initialValue);

    const increment = (): void => {
        setCount(prev => prev + step);
    };

    const decrement = (): void => {
        setCount(prev => prev - step);
    };

    const reset = (): void => {
        setCount(initialValue);
    };

    return { count, increment, decrement, reset, setCount };
}
