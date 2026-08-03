'use client';

import { useLocalStorage } from '../hooks/useLocalStorage';
import './LocalStorageDemo.css';

export function LocalStorageDemo() {
    const [name, setName] = useLocalStorage<string>('name', '');
    const [age, setAge] = useLocalStorage<number>('age', 0);

    return (
        <div className="local-storage-demo">
            <h3 className="local-storage-demo__title">
                <i className="fas fa-database"></i> useLocalStorage
            </h3>
            
            <div className="local-storage-demo__fields">
                <div className="local-storage-demo__field">
                    <label>Nom :</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tape ton nom..."
                    />
                </div>
                
                <div className="local-storage-demo__field">
                    <label>Âge :</label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(Number(e.target.value))}
                        placeholder="Tape ton âge..."
                    />
                </div>
            </div>
            
            <div className="local-storage-demo__info">
                <p><i className="fas fa-info-circle"></i> Les données sont sauvegardées automatiquement dans localStorage</p>
                <p className="local-storage-demo__data">
                    <i className="fas fa-save"></i> 
                    name: "<strong>{name || 'vide'}</strong>" | age: <strong>{age}</strong>
                </p>
            </div>
        </div>
    );
}
