import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Header() {
    const [open, setOpen] = useState(false)

    return (
        <header className='fixed top-0 left-0 right-0 z-50 bg-zinc-950 shadow-md'>
            <div className='max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 h-14'>
                <a href='/'>
                    <img src="/logo.png" alt="Tripzy logo" className='h-20' />
                </a>

                {/* Desktop nav */}
                <nav className='hidden md:flex items-center gap-8'>
                    <a href='/' className='text-gray-300 hover:text-white'>Home</a>
                    <a href='/about' className='text-gray-300 hover:text-white'>About</a>
                    <a href='#explore' className='text-gray-300 hover:text-white'>Explore</a>
                    <a href='#footer' className='text-gray-300 hover:text-white'>Support</a>
                </nav>

                {/* Mobile hamburger */}
                <div className='md:hidden'>
                    <button
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        onClick={() => setOpen((s) => !s)}
                        className='p-2 text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu drawer */}
            <div className={`md:hidden bg-[rgba(0,0,0,0.96)] w-full transition-max-h duration-300 overflow-hidden ${open ? 'max-h-56' : 'max-h-0'}`}>
                <nav className='flex flex-col px-4 pb-4 pt-2 space-y-2'>
                    <a href='/' onClick={() => setOpen(false)} className='text-gray-300 hover:text-white py-2 border-b border-gray-800'>Home</a>
                    <a href='/about' onClick={() => setOpen(false)} className='text-gray-300 hover:text-white py-2 border-b border-gray-800'>About</a>
                    <a href='#explore' onClick={() => setOpen(false)} className='text-gray-300 hover:text-white py-2 border-b border-gray-800'>Explore</a>
                    <a href='#footer' onClick={() => setOpen(false)} className='text-gray-300 hover:text-white py-2'>Support</a>
                </nav>
            </div>
        </header>
    )
}

export default Header
