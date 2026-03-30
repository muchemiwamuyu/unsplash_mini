import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import HeroComponent from '../components/HeroComponent'
import PhotosGrid from '../components/PhotosGrid'

function Home() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (location.state?.initialQuery) {
      setSearchQuery(location.state.initialQuery);
      // clear state so it doesn't persist on refresh if we don't want it to
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  return (
    <div className='bg-white min-h-screen'>
      <Header onSearch={handleSearch} initialQuery={searchQuery} />

      {/* Show Hero only when there's no search query */}
      {!searchQuery && (
        <div className='my-8'>
          <HeroComponent onSearch={handleSearch} />
        </div>
      )}

      {/* photos grid */}
      <div className='my-8'>
        <PhotosGrid query={searchQuery} />
      </div>
    </div>
  )
}

export default Home