import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Header({ onSearch, initialQuery }) {
  const [query, setQuery] = useState(initialQuery || '');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const trendingSearches = ['Film Camera', 'Architecture', 'Nature', 'Travel'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (item) => {
    setQuery(item);
    onSearch(item);
    setShowSuggestions(false);
  };

  // Sync internal state with external prop
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  return (
    <div className='bg-white sticky top-0 z-50 border-b border-gray-100'>
      <section className='flex gap-4 sm:gap-8 items-center p-4 max-w-screen-2xl mx-auto'>
        {/* logo */}
        <Link to="/" className='cursor-pointer' onClick={() => onSearch && onSearch('')}>
          <h1 className='text-xl sm:text-2xl font-bold tracking-tight'>Unsplash_mini</h1>
        </Link>
        
        {/* search bar */}
        <div className="flex-1 relative">
          <form onSubmit={handleSubmit}>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search photos..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-full focus:bg-white focus:ring-2 focus:ring-blue-400 outline-none transition-all text-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
              />
            </div>
          </form>

          {showSuggestions && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowSuggestions(false)} 
              />
              <div className="absolute top-12 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-2xl p-6 z-20">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Trending Searches</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                  {trendingSearches.map((item) => (
                    <button 
                      key={item} 
                      onClick={() => handleSuggestionClick(item)}
                      className="text-left px-3 py-2 hover:bg-gray-50 rounded-lg flex items-center gap-3 group transition-colors"
                    >
                      <svg className="w-4 h-4 text-gray-300 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l4-16m2 16l4-16" />
                      </svg>
                      <span className="text-gray-700 font-medium">{item}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* CTA - Hidden on mobile for cleaner look */}
        <div className='hidden lg:flex gap-6 items-center'>
          <Link to="/favorites" className='text-sm text-gray-500 hover:text-black font-medium flex items-center gap-1'>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Favorites
          </Link>
          <button className='text-sm text-gray-500 hover:text-black font-medium'>Login</button>
          <button className='border border-gray-300 px-4 py-1.5 rounded-lg text-sm font-medium text-gray-500 hover:text-black hover:border-black transition-all'>Submit an image</button>
        </div>
      </section>
    </div>
  )
}

export default Header

