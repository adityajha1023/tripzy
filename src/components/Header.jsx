import React from 'react'

function Header() {
    return (
        <div className='fixed flex flex-row justify-between items-center px-4 h-14 w-full bg-[rgba(0,0,0,0.95)]  shadow-md z-50'>
            <img src="/logo.png" alt="" className='h-20'/>
            <ul className='flex justify-between items-center gap-10'>
                <a href='/' className='text-gray-300 hover:text-white'>Home</a>
                <a href='/about' className='text-gray-300 hover:text-white'>About</a>
                <a href='#explore' className='text-gray-300 hover:text-white'>Explore</a>
                <a href='#footer' className='text-gray-300 hover:text-white'>Support</a>
            </ul>
        </div>
    )
}

export default Header
