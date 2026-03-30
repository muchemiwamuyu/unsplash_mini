import React, { useState } from 'react'

function HeroComponent({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch && query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className='relative w-full h-[500px] flex items-center justify-center overflow-hidden'>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1477346611705-65d1883cee1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className='relative z-10 w-full max-w-3xl px-6 text-white'>
        <div className='mb-8'>
          <h1 className='text-4xl md:text-5xl font-bold mb-4'>Unsplash_mini</h1>
          <p className='text-lg md:text-xl font-medium mb-2'>
            The internet’s source for visuals.
          </p>
          <p className='text-lg md:text-xl opacity-90'>
            Powered by creators everywhere.
          </p>
        </div>

        <form onSubmit={handleSubmit} className='w-full'>
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search high-resolution photos"
              className="w-full pl-12 pr-4 py-4 bg-white rounded-lg text-black text-lg focus:ring-4 focus:ring-white/20 outline-none transition-all shadow-2xl"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </form>

        <div className="mt-4 text-sm font-medium">
          <span className="opacity-80">Trending: </span>
          <button onClick={() => onSearch('flower')} className="hover:text-gray-300 transition-colors">flower</button>,{' '}
          <button onClick={() => onSearch('wallpapers')} className="hover:text-gray-300 transition-colors">wallpapers</button>,{' '}
          <button onClick={() => onSearch('backgrounds')} className="hover:text-gray-300 transition-colors">backgrounds</button>,{' '}
          <button onClick={() => onSearch('happy')} className="hover:text-gray-300 transition-colors">happy</button>,{' '}
          <button onClick={() => onSearch('love')} className="hover:text-gray-300 transition-colors">love</button>
        </div>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-4 left-6 z-10 text-white/60 text-xs">
        Photo by <span className="text-white/80 hover:text-white cursor-pointer transition-colors underline">Unsplash Contributors</span>
      </div>
    </div>
  )
}

export default HeroComponent