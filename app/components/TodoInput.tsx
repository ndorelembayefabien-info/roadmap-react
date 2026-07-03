'use client';

import * as React from 'react';
import { useState } from 'react';
import './TodoInput.css';

interface TodoInputProps {
  onAddTodo: (text: string) => void;
}

export function TodoInput({ onAddTodo }: TodoInputProps) {
  const [inputValue, setInputValue] = useState<string>('');
  
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      alert('Veuillez entrer une tâche !');
      return;
    }
    
    onAddTodo(inputValue);
    setInputValue('');
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input__field"
        placeholder="Ajouter une tâche..."
        value={inputValue}
        onChange={handleChange}
      />
      <button type="submit" className="todo-input__btn">
        Ajouter
      </button>
    </form>
  );
}
