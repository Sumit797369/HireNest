import React from 'react'

function Navbar(){
  return (
    <div className='h-16 sm:h-20 flex items-center w-full px-4 sm:px-10 lg:px-20'>
      <div className="text-2xl sm:text-3xl font-bold">
        HireNest<span className='text-red-600'>.</span>
      </div>
    </div>
  )
}

export default Navbar