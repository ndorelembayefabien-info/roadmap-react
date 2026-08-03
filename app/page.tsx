'use client';

import Link from 'next/link';
import { useState } from 'react';
import './page.css';

export default function HomePage() {
  
  const jours = [
    { 
      id: 1, 
      titre: 'Props', 
      description: 'Les bases des props en TypeScript', 
      date: 'Jour 1', 
      completed: true,
      icon: 'fa-boxes'
    },
    { 
      id: 2, 
      titre: 'State avec useState', 
      description: 'Gestion de l\'état local', 
      date: 'Jour 2', 
      completed: true,
      icon: 'fa-database'
    },
    { 
      id: 3, 
      titre: 'useEffect', 
      description: 'Effets de bord et appels API', 
      date: 'Jour 3', 
      completed: true,
      icon: 'fa-sync'
    },
    { 
      id: 4, 
      titre: 'useRef', 
      description: 'Accès au DOM et valeurs persistantes', 
      date: 'Jour 4', 
      completed: true,
      icon: 'fa-bullseye'
    },
    { 
      id: 5, 
      titre: 'useContext', 
      description: 'Partage de données sans prop drilling', 
      date: 'Jour 5', 
      completed: true,
      icon: 'fa-globe'
    },
    { 
      id: 6, 
      titre: 'useReducer', 
      description: 'Gestion d\'état complexe', 
      date: 'Jour 6', 
      completed: true,
      icon: 'fa-code-branch'
    },
    { 
      id: 7, 
      titre: 'Custom Hooks', 
      description: 'Création de hooks personnalisés', 
      date: 'Jour 7', 
      completed: true,
      icon: 'fa-tools'
    },
  ];

  const totalJours = jours.length;
  const joursCompleted = jours.filter(j => j.completed).length;
  const progression = Math.round((joursCompleted / totalJours) * 100);

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="home-header-content">
          <div className="home-header-left">
            <span className="home-header-icon">
              <i className="fas fa-code"></i>
            </span>
            <h1 className="home-header-title">Roadmap React + Next.js</h1>
          </div>
          <p className="home-header-subtitle">
            De zéro aux bonnes bases — avec TypeScript
          </p>
        </div>
      </header>

      <section className="home-section">
        <div className="home-card home-card--progress">
          <div className="home-progress-header">
            <h2 className="home-section-title">
              <i className="fas fa-chart-line" style={{ marginRight: '0.5rem', color: '#667eea' }}></i>
              Progression
            </h2>
            <span className="home-progress-text">
              {joursCompleted} / {totalJours} jours
            </span>
          </div>
          <div className="home-progress-bar">
            <div 
              className="home-progress-bar-fill" 
              style={{ width: `${progression}%` }}
            ></div>
          </div>
          <p className="home-progress-percentage">{progression}% complété</p>
        </div>
      </section>

      <section className="home-section">
        <div className="home-stats">
          <div className="home-stat-card">
            <span className="home-stat-icon">
              <i className="far fa-calendar-alt"></i>
            </span>
            <span className="home-stat-number">{totalJours}</span>
            <span className="home-stat-label">Jours totaux</span>
          </div>
          <div className="home-stat-card home-stat-card--completed">
            <span className="home-stat-icon">
              <i className="fas fa-check-circle"></i>
            </span>
            <span className="home-stat-number">{joursCompleted}</span>
            <span className="home-stat-label">Jours complétés</span>
          </div>
          <div className="home-stat-card home-stat-card--remaining">
            <span className="home-stat-icon">
              <i className="fas fa-clock"></i>
            </span>
            <span className="home-stat-number">{totalJours - joursCompleted}</span>
            <span className="home-stat-label">Jours restants</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <h2 className="home-section-title">
          <i className="fas fa-book" style={{ marginRight: '0.5rem', color: '#667eea' }}></i>
          Exercices quotidiens
        </h2>
        <div className="home-grid">
          {jours.map((jour) => (
            <Link 
              key={jour.id} 
              href={`/exercices/jour${jour.id}`}
              className={`home-card home-card--jour ${jour.completed ? 'home-card--completed' : ''}`}
            >
              <div className="home-jour-header">
                <span className="home-jour-badge">{jour.date}</span>
                {jour.completed ? (
                  <span className="home-jour-status">
                    <i className="fas fa-check-circle"></i>
                  </span>
                ) : (
                  <span className="home-jour-status home-jour-status--pending">
                    <i className="fas fa-hourglass-half"></i>
                  </span>
                )}
              </div>
              <div className="home-jour-icon">
                <i className={`fas ${jour.icon}`}></i>
              </div>
              <h3 className="home-jour-title">{jour.titre}</h3>
              <p className="home-jour-description">{jour.description}</p>
              <div className="home-jour-footer">
                <span className="home-jour-link">
                  {jour.completed ? 'Voir' : 'Commencer'}
                  <i className="fas fa-arrow-right" style={{ marginLeft: '0.3rem', fontSize: '0.7rem' }}></i>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <p className="home-footer-text">
          <i className="fas fa-quote-left" style={{ marginRight: '0.5rem', color: '#667eea', opacity: 0.5 }}></i>
          La régularité prime sur l'intensité — Coder tous les jours, même 30 minutes.
        </p>
        <p className="home-footer-author">
          <i className="fas fa-graduation-cap" style={{ marginRight: '0.3rem' }}></i>
          Fabien • L2 Informatique • 2026
        </p>
      </footer>
    </div>
  );
}
