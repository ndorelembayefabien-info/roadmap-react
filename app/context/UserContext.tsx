'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type User = { name: string; email: string } | null;

interface UserContextType {
    user: User;
    login: (name: string, email: string) => void;
    logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User>(null);

    const login = (name: string, email: string) => {
        setUser({ name, email });
        console.log('Utilisateur connecte :', name);
    };

    const logout = () => {
        setUser(null);
        console.log('Utilisateur deconnecte');
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser doit être utilisé dans un UserProvider');
    }
    return context;
}
