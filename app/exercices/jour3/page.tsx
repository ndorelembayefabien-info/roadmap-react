'use client';

import { useState } from 'react';
import { DataFetcher } from '../../components/DataFetcher';
import { TimerCounter } from '../../components/TimerCounter';
import './page.css';

export default function Jour3Page() {
  const [userId, setUserId] = useState<number | undefined>(undefined);
  const [showDataFetcher, setShowDataFetcher] = useState<boolean>(true);
  const [showTimer, setShowTimer] = useState<boolean>(true);

  return (
    <div className="jour3-container">
      <h1 className="jour3-title"> Exercices - Jour 3</h1>
      <h2 className="jour3-subtitle"> useEffect - Effets de bord</h2>
      
      <section className="jour3-section">
        <h3 className="jour3-section-title"> Data Fetcher avec useEffect</h3>
        
        <div className="jour3-controls">
          <div className="jour3-control-group">
            <label>Filtrer par ID :</label>
            <select 
              value={userId || ''} 
              onChange={(e) => setUserId(e.target.value ? Number(e.target.value) : undefined)}
            >
              <option value="">Tous les utilisateurs</option>
              <option value="1">Utilisateur 1</option>
              <option value="2">Utilisateur 2</option>
              <option value="3">Utilisateur 3</option>
            </select>
          </div>
          
          <div className="jour3-control-group">
            <label>
              <input
                type="checkbox"
                checked={showDataFetcher}
                onChange={() => setShowDataFetcher(!showDataFetcher)}
              />
              Afficher le composant
            </label>
          </div>
        </div>
        
        {showDataFetcher && <DataFetcher userId={userId} />}
        
        {!showDataFetcher && (
          <div className="jour3-message">
            <p> Le composant DataFetcher est masqué</p>
            <p className="jour3-message-hint">Regarde la console pour voir les effets de montage/démontage</p>
          </div>
        )}
      </section>
      
      <section className="jour3-section">
        <h3 className="jour3-section-title"> Timer Counter avec useEffect</h3>
        
        <div className="jour3-controls">
          <div className="jour3-control-group">
            <label>
              <input
                type="checkbox"
                checked={showTimer}
                onChange={() => setShowTimer(!showTimer)}
              />
              Afficher le timer
            </label>
          </div>
        </div>
        
        {showTimer && <TimerCounter initialValue={0} step={1} />}
        
        {!showTimer && (
          <div className="jour3-message">
            <p> Le Timer Counter est masqué</p>
            <p className="jour3-message-hint">Le timer est automatiquement nettoyé</p>
          </div>
        )}
      </section>
      
      <section className="jour3-section">
        <h3 className="jour3-section-title"> Comprendre useEffect</h3>
        
        <div className="jour3-explications">
          <div className="jour3-explication-card">
            <h4> 1. useEffect avec dépendances vides</h4>
            <code>
              {`useEffect(() => {
  // code exécuté une seule fois
}, []);`}
            </code>
            <p>Exécuté <strong>une seule fois</strong> après le premier rendu (montage)</p>
            <p className="jour3-explication-example">Exemple : Appel API initial</p>
          </div>
          
          <div className="jour3-explication-card">
            <h4> 2. useEffect avec dépendances</h4>
            <code>
              {`useEffect(() => {
  // code exécuté quand les dépendances changent
}, [state, props]);`}
            </code>
            <p>Exécuté à chaque fois que les dépendances <strong>changent</strong></p>
            <p className="jour3-explication-example">Exemple : Recharger quand userId change</p>
          </div>
          
          <div className="jour3-explication-card">
            <h4> 3. useEffect sans dépendances</h4>
            <code>
              {`useEffect(() => {
  // code exécuté à chaque rendu
});`}
            </code>
            <p>Exécuté à <strong>CHAQUE</strong> rendu (à éviter sauf cas spécifique)</p>
            <p className="jour3-explication-example">Exemple : Log de rendu (débug)</p>
          </div>
          
          <div className="jour3-explication-card">
            <h4> 4. useEffect avec nettoyage</h4>
            <code>
              {`useEffect(() => {
  // code exécuté au montage
  
  return () => {
    // nettoyage exécuté au démontage
  };
}, []);`}
            </code>
            <p>Le <strong>cleanup</strong> s'exécute au démontage ou avant le prochain effet</p>
            <p className="jour3-explication-example">Exemple : Supprimer un timer, un écouteur d'événement</p>
          </div>
        </div>
      </section>
    </div>
  );
}