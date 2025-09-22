import React from 'react'
import Header from '../components/Header'
import HeroComponent from '../components/HeroComponent'
import PhotosGrid from '../components/PhotosGrid'

function Home() {
  return (
    <div>
      <Header />
      {/* hero section */}
      <div className='my-8'>
        <HeroComponent />
      </div>
      {/* photos grid */}
      <div className='my-8'>
        <PhotosGrid />
      </div>
    </div>
  )
}

export default Home