'use client';

import { useWindowSize } from '../hooks/useWindowSize';
import './WindowSizeDemo.css';

export function WindowSizeDemo() {
    const { width, height } = useWindowSize();

    return (
        <div className="window-size-demo">
            <h3 className="window-size-demo__title">
                <i className="fas fa-desktop"></i> useWindowSize
            </h3>
            
            <div className="window-size-demo__values">
                <div className="window-size-demo__value">
                    <span className="window-size-demo__label">Largeur :</span>
                    <span className="window-size-demo__number">{width}px</span>
                </div>
                <div className="window-size-demo__value">
                    <span className="window-size-demo__label">Hauteur :</span>
                    <span className="window-size-demo__number">{height}px</span>
                </div>
            </div>
            
            <div className="window-size-demo__bar">
                <div 
                    className="window-size-demo__bar-fill"
                    style={{ width: `${(width / 1920) * 100}%` }}
                ></div>
            </div>
            
            <div className="window-size-demo__info">
                <p><i className="fas fa-sync"></i> Redimensionne la fenêtre pour voir les changements !</p>
                <p><i className="fas fa-code"></i> Hook: <strong>useWindowSize</strong></p>
            </div>
        </div>
    );
}
