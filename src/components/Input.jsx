import React from 'react';

function Input({ onSubmit, setInputValue, inputValue, inputRef }) {
  return (
    <form onSubmit={onSubmit}>
      <div className='flex items-center gap-2 mb-4'>
        <input
          ref={inputRef}
          type='text'
          className='flex-1 bg-white/90 text-gray-800 rounded-xl py-2 px-3 outline-none placeholder-gray-400 focus:ring-2 focus:ring-sky-600 transition-all'
          placeholder='Enter your tasks...'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          className='bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md transition-all active:scale-95'
          onClick={onSubmit}
        >
          Add
        </button>
      </div>
    </form>
  );
}

export default Input;
