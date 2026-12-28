import React, { useEffect } from 'react'
import { ShoppingBag, Heart, Search,Menu, Logs } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {

  const [showMenu, setshowMenu] = useState(false)
  const [isScrolled, setisScrolled] = useState(false)

  useEffect(()=>{

    const handleScroll = () => {
    setisScrolled(window.scrollY > 0)
  }

  window.addEventListener('scroll', handleScroll)
  
  return ()=>window.removeEventListener('scroll',handleScroll)

  },[])

  const toggleMenu = ()=>{
    setshowMenu(!showMenu);
  }

  return (

    <header className={`fixed top-0 left-0 w-full z-10 ${isScrolled ? 'shadow-md' : '' }`}>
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

          {/* Input Field */}
          <div className='md:flex p-1 border-2 border-green-600 rounded-4xl hidden'>
            <input type="text" id='text' placeholder='Search' className='outline-none h-[4vh] flex-1 pl-3 pt-2' />
            <button className='bg-linear-to-r from-lime-500 to-green-600 text-white flex justify-center w-10 h-10 rounded-full items-center text-xl'><Search /></button>
          </div>

          <a href="#" className='text-zinc-800 text-2xl'><Heart /></a>
          <a href="#" className='text-zinc-800 text-2xl'><ShoppingBag /></a>
          <a href="#" className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
          {showMenu ? <Logs /> : <Menu /> }
            </a>
        </div>

        {/* Mobile Menu */}
        <div className={`flex flex-col gap-y-10 md:hidden absolute bg-green-500/37 backdrop-blur-xl p-10 -left-full -translate-x-1/2 top-30 items-center transition-all duration-400 ${showMenu ? 'left-1/2' : ""} `}>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:underline hover:underline-offset-2'>Home</a>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-600 hover:underline hover:underline-offset-2'>About</a>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-600 hover:underline hover:underline-offset-2'>Process</a>
          <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-600 hover:underline hover:underline-offset-2'>Contact Us</a>

          <div className='md:hidden p-1 border-2 border-green-600 rounded-4xl flex'>
            <input type="text" id='text' placeholder='Search' className='outline-none h-[4vh] flex-1 pl-3 pt-2' />
            <button className='bg-linear-to-r from-lime-500 to-green-600 text-white flex justify-center w-10 h-10 rounded-full items-center text-xl'><Search /></button>
          </div> 
        </div>

        


      </nav>
    </header>
  )
}

export default Navbar