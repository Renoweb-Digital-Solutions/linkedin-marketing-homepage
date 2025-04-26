"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const InfiniteSlider = ({ images, speed, small }) => {
    const [width, setWidth] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            setWidth(containerRef.current.scrollWidth / 2);
        }
    }, [images]);

    return (
        <div className="relative w-9/12 md:w-[700px] lg:w-[1400px] mx-auto overflow-hidden">
            {/* Background Blur Mask (Ensures it stays always) */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                <div className="absolute top-0 left-0 h-full w-18 md:w-24 bg-gradient-to-r from-secondary-blue via-transparent to-transparent" />
                <div className="absolute top-0 right-0 h-full w-18 md:w-24 bg-gradient-to-l from-secondary-blue via-transparent to-transparent" />
            </div>

            {/* Image Slider */}
            <motion.div
                className="flex space-x-6"
                style={{ width: "max-content" }}
                animate={{ x: -width }}
                transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: speed || 50,
                    ease: "linear",
                }}
                ref={containerRef}
            >
                {[...images, ...images].map((src, index) => (
                    <Image
                        width={small ? 200 : 300}
                        height={small ? 200 : 300}
                        key={index}
                        src={src}
                        className={`w-7/12 md:w-[9/12]  object-cover rounded-2xl ${small ? "h-20 md:h-50" : "h-70 md:h-90"} `}
                        alt={`slide-${index}`}
                    />
                ))}
            </motion.div>
        </div>
    );
};

export default InfiniteSlider;
