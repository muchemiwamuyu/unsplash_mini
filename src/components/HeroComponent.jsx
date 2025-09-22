import React from 'react'

function HeroComponent() {
  return (
    <div className=' p-8 flex flex-col-1 gap-5 mx-auto max-w-6xl'>
        {/* introduction */}
        <div className='space-y-5'>
            <h1 className='text-4xl font-bold'>Unsplash_mini</h1>
            <p className='text-lg text-black leading-6'>Your source for stunning visuals, <br /> crafted by creators everywhere.</p>
            <input type="text" className='bg-[#EEEEEE] w-120 h-18 p-2 text-sm rounded' placeholder='Search photos and illustrations'/>
        </div>
        {/* main cards */}
        <div className='w-1/2 flex p-2 gap-3'>
            {/* card1 */}
            <div className='w-1/2 relative rounded'>
                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="card1" className='h-full w-full object-cover'/>
                <div className='absolute bottom-0 left-0 p-4 text-white'>
                    <h2 className='text-lg font-semibold'>Photo by John Doe</h2>
                    <p className='text-sm'>Nature</p>
                </div>
            </div>

            {/* card2 */}
            <div className='w-1/2 relative rounded'>
                <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="card2" className='h-full w-full object-cover'/>
                <div className='absolute bottom-0 left-0 p-4 text-white'>
                    <h2 className='text-lg font-semibold'>Photo by Jane Smith</h2>
                    <p className='text-sm'>Cityscape</p>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default HeroComponent