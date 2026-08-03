'use client';

import { ThemeProvider } from '../../context/ThemeContext';
import { UserProvider } from '../../context/UserContext';
import { ThemeToggle } from '../../components/ThemeToggle';
import { UserStatus } from '../../components/UserStatus';
import './page.css';

export default function Jour5Page() {
    return (
        <ThemeProvider>
            <UserProvider>
                <div className="jour5-container">
                    <h1 className="jour5-title">
                        <i className="fas fa-book-open"></i> Exercices - Jour 5
                    </h1>
                    <h2 className="jour5-subtitle">
                        <i className="fas fa-link"></i> useContext - Partage de donnees
                    </h2>

                    <section className="jour5-section">
                        <h3 className="jour5-section-title">
                            <i className="fas fa-palette"></i> Theme avec useContext
                        </h3>
                        
                        <div className="jour5-card">
                            <p className="jour5-demo-text">
                                <i className="fas fa-info-circle"></i> Cette page utilise le contexte de theme !
                            </p>
                            <ThemeToggle />
                        </div>
                    </section>

                    <section className="jour5-section">
                        <h3 className="jour5-section-title">
                            <i className="fas fa-user"></i> Utilisateur avec useContext
                        </h3>
                        
                        <div className="jour5-card">
                            <UserStatus />
                        </div>
                    </section>

                    <section className="jour5-section">
                        <h3 className="jour5-section-title">
                            <i className="fas fa-graduation-cap"></i> Comprendre useContext
                        </h3>
                        
                        <div className="jour5-explications">
                            <div className="jour5-explication-card">
                                <h4><i className="fas fa-code"></i> 1. Creer un contexte</h4>
                                <code>{`const ThemeContext = createContext({
    theme: 'clair',
    toggleTheme: () => {}
});`}</code>
                                <p>Definit le type de donnees partagees</p>
                            </div>
                            
                            <div className="jour5-explication-card">
                                <h4><i className="fas fa-box"></i> 2. Provider</h4>
                                <code>{`<ThemeContext.Provider value={{ theme, toggleTheme }}>
    {children}
</ThemeContext.Provider>`}</code>
                                <p>Fournit les donnees aux composants enfants</p>
                            </div>
                            
                            <div className="jour5-explication-card">
                                <h4><i className="fas fa-hand-holding"></i> 3. Consommer</h4>
                                <code>{`const { theme } = useContext(ThemeContext);`}</code>
                                <p>Recupere les donnees dans un composant</p>
                            </div>
                            
                            <div className="jour5-explication-card">
                                <h4><i className="fas fa-tools"></i> 4. Custom Hook</h4>
                                <code>{`function useTheme() {
    return useContext(ThemeContext);
}`}</code>
                                <p>Facilite la reutilisation du contexte</p>
                            </div>
                        </div>
                    </section>
                </div>
            </UserProvider>
        </ThemeProvider>
    );
}
