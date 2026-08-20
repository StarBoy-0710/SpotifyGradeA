import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { categoryData } from '../../Data';

const Searchpage = () => {
  // 1. Declare state first
  const [searchTerm, setSearchTerm] = useState('');

  // 2. Filter categories using searchTerm
  const filteredCategories = categoryData.filter((category) =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 3. Return JSX
  return (
    <div className="p-6 md:p-8 text-white w-full max-w-7xl mx-auto space-y-8 pb-28 font-sans">
      
      {/* Search Input Bar */}
      <div className="relative max-w-xl">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-6 h-6" />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="What do you want to listen to?" 
          className="w-full bg-white text-black placeholder-zinc-500 pl-12 pr-4 py-3.5 rounded-full text-base font-medium focus:outline-none focus:ring-2 focus:ring-white"
        />
      </div>

      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Browse Categories</h2>

      {/* Responsive Grid: 2 cols mobile -> 5 cols desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((item) => (
            <div 
              key={item.id} 
              className={`h-36 md:h-44 rounded-xl p-5 font-bold text-lg md:text-xl bg-linear-to-br ${item.color} hover:scale-[1.02] transition-transform duration-200 cursor-pointer shadow-lg`}
            >
              {item.title}
            </div>
          ))
        ) : (
          <p className="col-span-full text-zinc-400 text-base">No categories found</p>
        )}
      </div>

    </div>
  );
};

export default Searchpage;