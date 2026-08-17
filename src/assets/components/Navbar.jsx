import React from 'react'
import cat from '../Picture/CatProfile.png'
const Navbar = () => {
  return (
    <div>
      <div className="w-full h-12 bg-zinc-800">
        {/* 50% of navbar  */}
        <div className="w-[50%] h-full flex items-center gap-3">
          {/*  */}
          <div>
            <img src={cat} alt="" className='w-8 h-8 rounded-full object-fit' />
          </div>
          <div>
            <button className=' w-10 h-full border border-white rounded-md text-white hover:bg-green-500 transition-all duration-250 ease-in-out'>All</button>
          </div>
          <div>
            <button className=' w-15 h-full border border-white rounded-md text-white hover:bg-green-500 transition-all duration-250 ease-in-out'>Music</button>
          </div>
          <div>
            <button className=' w-19 h-full border border-white rounded-md text-white hover:bg-green-500 transition-all duration-250 ease-in-out'>Podcast</button>
          </div>
          {/*  */}
        </div>
      </div>
    </div>
  )
}

export default Navbar
