import React from 'react'
import { ShoppingBag, Heart, Search,Menu } from 'lucide-react'

const Navbar = () => {
  return (
    <header>
      <nav className='flex justify-between bg-white max-w-350 mx-auto md:h-[14vh] h-[12vh] items-center px-10'>
        <a href="#" className='text-3xl font-bold'>
          Gr<span className='text-green-600 uppercase'>o</span>via
        </a>

        { /* Desktop Menu */ }

        <div className='md:flex gap-x-15 hidden'>
          <a href="#" className='font-semibold tracking-wider text-green-600 hover:underline hover:underline-offset-2'>Home</a>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-600 hover:underline hover:underline-offset-2'>About</a>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-600 hover:underline hover:underline-offset-2'>Process</a>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-600 hover:underline hover:underline-offset-2'>Contact Us</a>
        </div>

        {/* Nav Action */}
        <div className='flex items-center gap-x-5'>

          <div className='md:flex p-1 border-2 border-green-600 rounded-4xl hidden'>
            <input type="text" id='text' placeholder='Search' className='outline-none h-[4vh] flex-1 pl-3 pt-2' />
            <button className='bg-linear-to-r from-lime-500 to-green-600 text-white flex justify-center w-10 h-10 rounded-full items-center text-xl'><Search /></button>
          </div>

          <a href="#" className='text-zinc-800 text-2xl'><Heart /></a>
          <a href="#" className='text-zinc-800 text-2xl'><ShoppingBag /></a>
          <a href="#" className='text-zinc-800 text-3xl'><Menu /></a>
        </div>

      </nav>
    </header>
  )
}

export default Navbar