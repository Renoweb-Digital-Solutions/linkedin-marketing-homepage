"use client"

// import { useState } from 'react';
import Image from 'next/image'
// import Button from './shared/Button'
// import { IoIosMenu, IoMdClose } from "react-icons/io";
import Link from 'next/link';


const Navbar = () => {
    // const [isMenuOpen, setIsMenuOpen] = useState(false);

    // const toggleMenu = () => {
    //     setIsMenuOpen(!isMenuOpen);
    // };

    return (
        <>
            <div
                className='poppins-regular w-auto md:mx-10 md:my-5 flex flex-row justify-between bg-primary-color'
            >
                <div>
                    <h2 className='text-3xl font-bold text-primary-blue'>Renoweb</h2>
                </div>

                <div className='hidden md:flex md:flex-row md:space-x-10 lg:space-x-16 my-auto text-lg'>
                    <Link href="/">
                        <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Services</p>
                    </Link>
                    <Link href="/case-studies">
                        <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Results</p>
                    </Link>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Pricing</p>
                    <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in'>Resources</p>
                </div>

                {/* <div className='md:hidden block my-auto p-5'>
                    {isMenuOpen ? (
                        <IoMdClose className='text-3xl cursor-pointer font-bold' onClick={toggleMenu} />
                    ) : (
                        <IoIosMenu className='text-3xl cursor-pointer font-bold' onClick={toggleMenu} />
                    )}
                </div> */}

                <div className='hidden md:block my-auto'>
                    <button className='bg-primary-blue text-[#fffbef] text-xl py-2 px-5 rounded-xl'>Get started</button>
                </div>
            </div>

            {/* Mobile dropdown menu */}
            {/* <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className='md:hidden fixed top-[70px] left-0 right-0 bg-[#1D1A1A]/80 backdrop-blur-xl z-40 flex flex-col w-full text-white'
                    >
                        <div className='flex flex-col w-full'>
                            <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Home</p>
                            <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Case-Studies</p>
                            <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Our-Blog</p>
                            <p className='cursor-pointer hover:text-[#3877F0] duration-300 ease-in p-4'>Products</p>
                            <div className='p-4'>
                                <Button classname="w-7/12 m text-center">Get in Touch</Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence> */}
        </>
    )
}

export default Navbar