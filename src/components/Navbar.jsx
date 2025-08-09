import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav className='flex bg-blue-900 px-4 py-5 items-center justify-between'>
            <h2 className='text-amber-50 cursor-pointer hover:underline text-xl'>Effica</h2>
            <div className='flex items-center justify-between gap-10'>
                <h2 className='text-amber-50 cursor-pointer hover:underline text-xl'>Home</h2>
                <h2 className='text-amber-50 cursor-pointer hover:underline text-xl'>About</h2>
                <h2 className='text-amber-50 cursor-pointer hover:underline text-xl'>FAQ & Help</h2>
                <h2 className='text-amber-50 cursor-pointer hover:underline text-xl'>Settings</h2>
                <h2 className='text-amber-50 cursor-pointer hover:underline text-xl'>Log in/Sign up</h2>
            </div>
        </nav>
    </div>
  )
}

export default Navbar