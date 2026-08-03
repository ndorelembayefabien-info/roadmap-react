'use client';

import { resolve } from "path";
import React from "react";
import { useState, useEffect } from "react";
import './DataFetcher.css';

interface User {
    id: number;
    name: string;
    username:string;
    email:string;
    phone:string;
    website:string;
}

interface DataFetcherProps{
    userId?:number;
}

export function DataFetcher ({userId}:DataFetcherProps){
    const [data, setData]=useState<User[]>([]);
    const [loading, setLoading]=useState<boolean>(true);
    const [error, setError]=useState<string | null>(null);
    const [refreshCount, setRefreshCount]=useState<number>(0);

    useEffect(()=>{
        console.log('useEffect Montage du composant');

        const fetchData = async ()=>{
            try{
                setLoading(true);
                setError(null);

                await new Promise(resolve=>setTimeout(resolve, 1500));

                const mockData:User[]=[
                    {id:1, name:'Fabien', username:'fabien_dev', email:'fabien@gmail.com', phone:'123445666', website:'fabien.dev'},
                    { id: 2, name: 'Marie', username: 'marie_coder', email: 'marie@email.com', phone: '987654321', website: 'marie.dev' },
                    { id: 3, name: 'Jean', username: 'jean_pro', email: 'jean@email.com', phone: '456789123', website: 'jean.pro' },
                ]

                if(userId){
                    const filtered = mockData.filter(user=>user.id===userId);
                    setData(filtered);
                } else{
                    setData(mockData);
                }
            } catch(err){
                setError('Erreur lors du chargement des donnees');
                console.log('Erreur:', err);
            } finally{
                setLoading(false);
            }
        };

        fetchData();

        return()=>{
            console.log('Nettoyage du composant DataFetcher');
        };
    }, [] );
    
    useEffect(()=>{
        console.log(` useEffect userId changer : ${userId}`);
    }, [userId]);

    useEffect(()=>{
        console.log('Rendue du composant DataFetcher')
    });

    useEffect(()=>{
        console.log('useEffect Mise en place du timer');

        const interval = setInterval(()=>{
            console.log('Tick du timer');
        }, 5000);

        return()=>{
            console.log('Nettoyage Suppression du timer');
            clearInterval(interval);
        };
    }, []);

    const handleRefresh =()=>{
        setRefreshCount(prev=>prev + 1);
        setLoading(true);

        setTimeout(()=>{
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="data-fetcher">
            <h3 className="data-fetcher__title">Gestion des donnees avec useEffect </h3>
            <div className="data-fetcher__info">
                <p>Rafraichissements: {refreshCount}</p>
                {userId && <p>Utilisateur ID: {userId}</p>}
            </div>
            <button className="data-fetcher__refresh-btn" onClick={handleRefresh} disabled={loading}>
                {loading ? ' Chargement...' : 'Rafraîchir'}
            </button>
            {loading && (
                <div className="data-fetcher__loading">
                    <div className="data-fetcher__spinner"></div>
                    <p>Chargement des données...</p>
                </div>
            )}
            {error && (
                <div className="data-fetcher__error">
                    <p> {error}</p>
                </div>
            )}
            {!loading && !error && (
                <div className="data-fetcher__data">
                    <h4>Données ({data.length})</h4>
                    <ul className="data-fetcher__list">
                     {data.map((user) => (
                            <li key={user.id} className="data-fetcher__item">
                                <strong>{user.name}</strong>
                                <span>{user.username}</span>
                                <span>{user.email}</span>
                                <span>{user.phone}</span>
                                <span>{user.website}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {!loading && !error && data.length === 0 && (
                <div className="data-fetcher__empty">
                    <p>Aucune donnée disponible</p>
                </div>
            )}
        </div>
    );
}