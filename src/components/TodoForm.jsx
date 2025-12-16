import React from 'react';
import TodoItem from './todoItem';
const TodoForm = ({ todos, onDeleteItem, onToggleCheck }) => {
  return (
    <div className='bg-white/20 backdrop-blur-md rounded-xl p-3 h-[300px] overflow-y-auto [scrollbar-gutter:stable] shadow-inner'>
      {todos.length === 0 ? (
        <div className='text-center text-gray-400 italic'>
          {' '}
          Your List is empty...{' '}
        </div>
      ) : (
        <div>
          <ul className='space-y-2'>
            <li>
              {' '}
              {todos.map((item, index) => (
                <TodoItem
                  item={item}
                  key={index}
                  index={index}
                  onDeleteItem={onDeleteItem}
                  onToggleCheck={onToggleCheck}
                />
              ))}{' '}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default TodoForm;
