'use client';

import { useReducer, useState } from 'react';
import './TodoReducer.css';

// 1️⃣ Types
type Todo = { id: number; text: string; done: boolean };

type Action =
    | { type: 'ADD'; payload: string }
    | { type: 'TOGGLE'; payload: number }
    | { type: 'DELETE'; payload: number }
    | { type: 'CLEAR' };

// 2️⃣ Reducer
function todoReducer(state: Todo[], action: Action) {
    switch (action.type) {
        case 'ADD':
            return [...state, { id: Date.now(), text: action.payload, done: false }];
        case 'TOGGLE':
            return state.map(todo =>
                todo.id === action.payload ? { ...todo, done: !todo.done } : todo
            );
        case 'DELETE':
            return state.filter(todo => todo.id !== action.payload);
        case 'CLEAR':
            return [];
        default:
            return state;
    }
}

export function TodoReducer() {
    const [todos, dispatch] = useReducer(todoReducer, []);
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            dispatch({ type: 'ADD', payload: text });
            setText('');
        }
    };

    const total = todos.length;
    const completed = todos.filter(t => t.done).length;
    const remaining = total - completed;

    return (
        <div className="todo-reducer">
            <h3 className="todo-reducer__title">
                <i className="fas fa-tasks"></i> Todo avec useReducer
            </h3>
            
            <div className="todo-reducer__stats">
                <span className="todo-reducer__stat">
                    <i className="fas fa-list"></i> Total: {total}
                </span>
                <span className="todo-reducer__stat todo-reducer__stat--completed">
                    <i className="fas fa-check"></i> Terminées: {completed}
                </span>
                <span className="todo-reducer__stat todo-reducer__stat--remaining">
                    <i className="fas fa-clock"></i> Restantes: {remaining}
                </span>
            </div>
            
            <form className="todo-reducer__form" onSubmit={handleSubmit}>
                <input
                    className="todo-reducer__input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Ajouter une tâche..."
                />
                <button className="todo-reducer__add-btn" type="submit">
                    <i className="fas fa-plus"></i> Ajouter
                </button>
            </form>
            
            {todos.length === 0 && (
                <p className="todo-reducer__empty">
                    <i className="fas fa-inbox"></i> Aucune tâche
                </p>
            )}
            
            <ul className="todo-reducer__list">
                {todos.map(todo => (
                    <li key={todo.id} className={`todo-reducer__item ${todo.done ? 'todo-reducer__item--done' : ''}`}>
                        <span className="todo-reducer__text">
                            {todo.text}
                        </span>
                        <div className="todo-reducer__item-actions">
                            <button 
                                className="todo-reducer__btn todo-reducer__btn--toggle"
                                onClick={() => dispatch({ type: 'TOGGLE', payload: todo.id })}
                            >
                                <i className="fas fa-check"></i>
                            </button>
                            <button 
                                className="todo-reducer__btn todo-reducer__btn--delete"
                                onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}
                            >
                                <i className="fas fa-trash"></i>
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
            
            {todos.length > 0 && (
                <button 
                    className="todo-reducer__clear-btn"
                    onClick={() => dispatch({ type: 'CLEAR' })}
                >
                    <i className="fas fa-eraser"></i> Tout supprimer
                </button>
            )}
        </div>
    );
}
