const Headings = ({ children, color, classname }) => {
    return (
        <h1 className={`${color === "blue" ? "text-primary-blue" : "text-primary-color"} text-3xl md:text-5xl font-extrabold text-center ${classname}`}>{children}</h1>
    )
}

export default Headings