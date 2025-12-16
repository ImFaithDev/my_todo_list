import React from 'react';

const TodoItem = ({ item, onDeleteItem, index, onToggleCheck }) => {
  return (
    <div className='flex items-center justify-between bg-white/10 hover:bg-white/20 rounded-xl px-4 py-2 my-2 transition-all shadow-sm'>
      <div className='flex items-center gap-3'>
        <input
          className='accent-sky-600 w-5 h-5 cursor-pointer'
          type='checkbox'
          checked={item.checked}
          onChange={() => onToggleCheck(index)}
        />
      </div>

      <div
        className={`text-base transition-all ${
          item.checked ? 'text-gray-600 line-through' : 'text-white'
        }`}
      >
        <span>{item.text}</span>
      </div>
      <div>
        <button
          className='text-red-400 hover:text-red-500 font-bold text-lg transition-all cursor-pointer'
          onClick={() => onDeleteItem(index)}
        >
          <svg
            class='h-6 w-6'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 -1 20 20'
            stroke='currentColor'
            aria-hidden='true'
          >
            <path
              stroke-linecap='round'
              stroke-linejoin='round'
              stroke-width='2'
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
