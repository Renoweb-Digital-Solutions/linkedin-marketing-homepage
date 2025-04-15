import React from 'react'

const BYSButton = ({ classname }) => {
    return (
        <div><button className={`mt-20 mb-30 px-20 py-3 bg-primary-color text-primary-blue rounded-2xl text-2xl font-bold hover:bg-primary-blue hover:text-primary-color hover:cursor-pointer duration-150 ease-in ${classname}`}><a href="#Pricing">Book your Seat</a></button></div>
    )
}

export default BYSButton