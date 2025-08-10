import React from 'react'
import {Menu, X} from 'lucide-react'
import {useState} from 'react'


const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false)
  return (
    <nav className='bg-blue-600 text-white p-4'>
        <div className='flex justify-between items-center'>
            <h1 className='text-xl font-bold'>mysite</h1>

{/* Hamburger button - only visible on mobile */}

            <button className='md:hidden' onClick={() =>setIsOpen(!isOpen)}>
                {isOpen ? <X /> : <Menu />}
            </button>

{/* Desktop menu */}
            <ul className='text-lg gap-6 md:flex hidden'>
                <li><a href='#home'>Home</a></li>
                <li><a href='#aboutus'>About Us</a></li>
                <li><a href='#contactus'>Contact</a></li>
                <li><a href='#subscribe'>Subscribe</a></li>
            </ul>
        </div>


        {
            isOpen && (
                 <ul className='mt-4 h-screen flex-col w-full text-center justify-center items-center space-y-9 text-2xl md:hidden'>
                <li><a href='#home'>Home</a></li>
                <li><a href='#aboutus'>About Us</a></li>
                <li><a href='#contactus'>Contact</a></li>
                <li><a href='#subscribe'>Subscribe</a></li>
            </ul>
            )
        }
          
    </nav>
  )
}

export default Navbar