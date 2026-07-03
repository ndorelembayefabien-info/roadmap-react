'use client';

import './TodoList.css';

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TodoListProps {
    todos: Todo[];
    onToggleTodo: (id: number) => void;
    onDeleteTodo: (id: number) => void;
}

export function TodoList({ todos, onToggleTodo, onDeleteTodo }: TodoListProps) {
    if (todos.length === 0) {
        return(
            <div className="todo-list__empty">
                <p className="todo-list__empty-text">Aucune tâche à afficher</p>
            </div>
        );
    }
    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <li key={todo.id} className="todo-list__item">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => onToggleTodo(todo.id)}
                        className="todo-list__checkbox"
                    />
                    <span className={`todo-list__text ${todo.completed ? 'complete' : ''}`}>
                        {todo.text}
                    </span>
                    <button
                        onClick={() => onDeleteTodo(todo.id)}
                        className="todo-list__delete"
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
}