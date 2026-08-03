import { useState, useCallback } from 'react';

interface UseToggleReturn {
    value: boolean;
    toggle: () => void;
    setTrue: () => void;
    setFalse: () => void;
    setValue: (value: boolean) => void;
}

export function useToggle(initialValue: boolean = false): UseToggleReturn {
    const [value, setValue] = useState<boolean>(initialValue);

    const toggle = useCallback((): void => {
        setValue(prev => !prev);
    }, []);

    const setTrue = useCallback((): void => {
        setValue(true);
    }, []);

    const setFalse = useCallback((): void => {
        setValue(false);
    }, []);

    return { value, toggle, setTrue, setFalse, setValue };
}
