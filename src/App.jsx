import React, { useDebugValue, useEffectEvent, useState } from 'react';
import { useEffect } from 'react';
import TodoForm from './components/TodoForm';
import Input from './components/Input';
import './App.css';
import TodoItem from './components/todoItem';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('todoItems'));
    return saved ? saved : [];
  });

  // useEffect(() => {
  //   const saved = JSON.parse(localStorage.getItem('todoItems')) || [];
  //   console.log('📥 خوانده شد:', saved);
  //   setTodos(saved);
  // }, []);

  const useDebouncedLocalStorage = (key, value, delay = 500) => {
    useEffect(() => {
      const timer = setTimeout(() => {
        localStorage.setItem(key, JSON.stringify(value));
      }, delay);

      return () => clearTimeout(timer);
    }, [key, value, delay]);
  };

  useDebouncedLocalStorage('todoItems', todos);

  // useEffect(() => {
  //   localStorage.setItem('todoItems', JSON.stringify(todos));
  // }, [todos]);

  const handleAdd = () => {
    if (inputValue.trim() === '') return;
    const newTodo = { text: inputValue.trim(), checked: false };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setInputValue('');
  };

  const handleKeypress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const handleDeleteItem = (indexToRemove) => {
    setTodos(todos.filter((_, index) => index !== indexToRemove));
  };

  const handleToggleCheck = (index) => {
    const updated = todos.map((todo, i) =>
      i === index ? { ...todo, checked: !todo.checked } : todo
    );
    setTodos(updated);
  };

  return (
    <div
      className='w-screen min-h-screen bg-gradient-to-br from-sky-900 to-indigo-950 flex justify-center items-start
    pt-10 text-white font-sans'
    >
      <div className='bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl w-[350px]'>
        <p className='text-2xl font-semibold font-mono text-center mb-5 text-sky-300'>
          My Todo List
        </p>
        <Input
          onAdd={handleAdd}
          onKeypress={handleKeypress}
          setInputValue={setInputValue}
          inputValue={inputValue}
        />
        <TodoForm
          todos={todos}
          onDeleteItem={handleDeleteItem}
          onToggleCheck={handleToggleCheck}
        />
      </div>
    </div>
  );
}

export default App;
