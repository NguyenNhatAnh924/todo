// Input.jsx
import React, { useState } from 'react';

const Input = ({ addTodo }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return; 
    addTodo(value); 
    setValue(''); 
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4 max-w-md mx-auto">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập công việc mới..."
        className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 rounded-lg transition-colors"
      >
        Thêm
      </button>
    </form>
  );
};

export default Input;
