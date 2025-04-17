"use client"

import { useState } from 'react';
import { IoIosMenu, IoMdClose } from "react-icons/io";
import Link from 'next/link';
import { useScroll } from '@/Context_API/ScrollContext';


const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { scrollToPricing } = useScroll();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <div
                className='poppins-regular w-auto md:mx-10 md:my-5 flex flex-row justify-between bg-primary-color'
            >
                <div>
                    <h2 className='p-4 md:p-auto text-3xl font-bold text-primary-blue'><Link href="/" onClick={() => setIsMenuOpen(false)}>Renoweb</Link></h2>
                </div>

                <div className='hidden md:flex md:flex-row md:space-x-10 lg:space-x-16 my-auto text-lg'>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Services</p>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Results</p>
                    {/* <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in' onClick={scrollToPricing}>Pricing</p> */}
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Resources</p>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'><Link href="/contact-us">Contact Us</Link></p>
                </div>

                <div className='md:hidden block my-auto p-5'>
                    {isMenuOpen ? (
                        <IoMdClose className='text-3xl cursor-pointer font-bold' onClick={toggleMenu} />
                    ) : (
                        <IoIosMenu className='text-3xl cursor-pointer font-bold' onClick={toggleMenu} />
                    )}
                </div>

                <div className='hidden md:block my-auto'>
                    <button className='bg-primary-blue text-[#fffbef] text-xl py-2 px-5 rounded-xl'><a href="#Pricing">Book your Seat</a></button>
                </div>
            </div>

            {/* Mobile dropdown menu */}

            <div
                className={`md:hidden fixed top-[70px] left-0 right-0 bg-primary-color/30 backdrop-blur-xl z-40 flex flex-col w-full overflow-hidden transition-all duration-400 ease-in-out ${isMenuOpen ? 'max-h-96' : 'max-h-0'
                    }`}
            >
                <div className='flex flex-col w-full'>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Services</p>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Results</p>
                    {/* <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'><a href="#Pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a></p> */}
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Resources</p>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4' onClick={() => setIsMenuOpen(false)}><Link href="/contact-us">Contact Us</Link></p>
                    <div className='p-4'>
                        <button className='bg-primary-blue text-[#fffbef] text-xl py-2 px-5 rounded-xl'><a href="#Pricing" onClick={() => setIsMenuOpen(false)}>Book your Seat</a></button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Navbar