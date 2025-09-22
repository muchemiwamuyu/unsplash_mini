import React from 'react'

function Header() {
  return (
    <div className='bg-[#FFFFFF] sticky top-0 z-10'>
      <section className='flex gap-8 items-center p-4'>
        {/* logo */}
        <div className=''>
          <h1 className='text-3xl font-bold '>Unsplash_mini</h1>
        </div>
        {/* search bar */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search free high-resolution photos"
            className="w-full px-4 py-2 bg-[#EEEEEE] rounded-lg"
          />
        </div>
        {/* CTA */}
        <div className='flex gap-4'>
          <button>Get unsplash+</button>
          <button className='text-[#767676]'>Login</button>
          <button className='border-2 border-gray-400 px-2 py-1 rounded text-[#767676] hover:text-black transition-all'>Submit an image</button>
        </div>

      </section>

      {/* navigation */}
      <div>
        <ul className='flex gap-6 p-4 overflow-x-auto text-[#767676]'>
          <li><a href="">Featured</a></li>
          <li><a href="">New</a></li>
          <li><a href="">Collections</a></li>
          <li><a href="">Topics</a></li>
          <li><a href="">Blog</a></li>
          <li><a href="">About</a></li>
          <li><a href="">3D renders</a></li>
          <li><a href="">travels</a></li>
          <li><a href="">Fashion</a></li>
          <li><a href="">Food</a></li>
          <li><a href="">Architecture</a></li>
        </ul>
      </div>
      <hr className='border-[#E0E0E0]'/>
    </div>
  )
}

export default Header
