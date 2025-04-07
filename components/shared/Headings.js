import React from 'react'

const Headings = ({ children, color }) => {
    return (
        <h1 className={`${color === "blue" ? "text-primary-blue" : "text-primary-color"} text-5xl font-extrabold text-center`}>{children}</h1>
    )
}

export default Headings