'use client';

import { useState } from 'react';
import {Counter} from '../../components/Counter';
import {TodoInput} from '../../components/TodoInput';
import {TodoList} from '../../components/TodoList';
import './page.css';

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export default function Jour2Page() {
    const [todos, setTodos] = useState<Todo[]>([]);

    const [nextId, setNextId] = useState<number>(1);

    const handleAddTodo = (text: string) => {
        const newTodo: Todo = {
            id: nextId,
            text: text,
            completed: false,
        };
        setTodos([...todos, newTodo]); // Ajoute la nouvelle tâche à la liste des tâches
        setNextId(nextId + 1);
    }

    const handleToggleTodo = (id: number) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    const handleDeleteTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    return(
        <div className="jour2-container">
            <h1 className="jour2-title">Exercice du Jour 2</h1>
            <section className="jour2-section">
                <h2 className="jour2-section-title">Compteur avec State</h2>
                <div className="jour2-counters">
                    <Counter initialValue={0} step={1} label="Compteur simple" />
                    <Counter initialValue={10} step={2} label="Pas de 5" />
                    <Counter initialValue={-5} step={2} label="Depart négatif" />
                </div>
            </section>
            <section className="jour2-section">
                <h2 className="jour2-section-title">Todo List avec State</h2>
                <div className="jour2-todo">
                    <TodoInput onAddTodo={handleAddTodo}/>
                    <div className="jour2-todo-stats">
                        <p>Total: {todos.length}</p>
                        <p>Terminées: {todos.filter(t => t.completed).length}</p>
                        <p>Restantes: {todos.filter(t=>!t.completed).length}</p>
                    </div>
                    <TodoList todos={todos} onToggleTodo={handleToggleTodo} onDeleteTodo={handleDeleteTodo}/>
                </div>
            </section>
        </div>
    )
}