"use client"
import Link from 'next/link';
import React, { useState, useEffect, useCallback } from 'react';

const BYSButton = ({ classname }) => {
    const [timeLeft, setTimeLeft] = useState({
        minutes: 59,
        seconds: 59
    });

    // Reset timer to 1 hour
    const resetTimer = useCallback(() => {
        setTimeLeft({ minutes: 59, seconds: 59 });
    }, []);

    // Update timer every second
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                // If time is up, reset to 1 hour
                if (prevTime.minutes === 0 && prevTime.seconds === 0) {
                    return { minutes: 59, seconds: 59 };
                }

                // Otherwise, decrement time
                if (prevTime.seconds === 0) {
                    return { minutes: prevTime.minutes - 1, seconds: 59 };
                } else {
                    return { ...prevTime, seconds: prevTime.seconds - 1 };
                }
            });
        }, 1000);

        // Cleanup interval on component unmount
        return () => clearInterval(timer);
    }, [resetTimer]);

    // Format time to always show 2 digits
    const formatTime = (num) => {
        return num.toString().padStart(2, '0');
    };
    return (
        // <div><button className={`mt-20 mb-30 px-20 py-3 bg-primary-color text-primary-blue rounded-2xl text-2xl font-bold hover:bg-primary-blue hover:text-primary-color hover:cursor-pointer duration-150 ease-in ${classname}`}><a href="#Pricing">Book your Seat</a></button></div>
        <div className="flex flex-col items-center my-10">
            {/* Discount badge */}
            <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 animate-pulse">
                90% OFF! 🔥
            </div>

            {/* Button with price information */}
            <Link href="/booking-form" className="no-underline">
                <button className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300">
                    <div className="absolute -top-3 -right-3 bg-yellow-400 text-red-700 text-xs font-extrabold p-1 rounded-full border-2 border-white flex items-center justify-center h-8 w-8">
                        90%
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-xs font-medium text-yellow-200 mb-1">
                            Offer ends in: <span className="font-bold">{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}</span>
                        </span>
                        <span className="text-lg">👇 Book Your Seat Now 👇</span>
                        <div className="mt-1 flex items-center">
                            <span className="text-gray-300 line-through text-sm mr-2">INR 999</span>
                            <span className="text-white text-xl font-bold flex items-center">
                                INR 99 <span className="ml-1 text-yellow-300">🔥</span>
                            </span>
                        </div>
                    </div>
                </button>
            </Link>
        </div>

    )
}

export default BYSButton