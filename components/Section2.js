const Section2 = () => {
    return (
        <div className="flex flex-col md:flex-row mt-[100px] md:mt-[200px] justify-between md:space-x-20">
            <div className="md:self-center py-10 flex md:justify-center bg-secondary-blue md:bg-primary-color text-primary-color md:text-secondary-blue rounded-r-3xl w-11/12 md:w-auto pr-5 md:pr-0">
                <h1 className="ml-10 md:ml-0  text-4xl md:text-5xl lg:text-7xl font-extrabold  md:w-6/12">
                    {/* <ReactTyped
                        strings={["LinkedIn paid <br /> advertising <br /> shouldn't be  difficult and <br /> expensive"]}
                        typeSpeed={50}
                        loop
                        style={{
                            fontSmooth: 'always',
                            WebkitFontSmoothing: 'antialiased',
                            MozOsxFontSmoothing: 'grayscale',
                            transition: 'all 0.3s ease-in-out',

                        }}
                        smartBackspace={true}
                    /> */}
                    LinkedIn paid <br /> advertising <br /> shouldn&rsquo;t be difficult and <br /> expensive
                </h1>
            </div>
            <div className="bg-secondary-blue  text-secondary-blue md:rounded-tl-3xl md:text-primary-color md:w-6/12 flex md:my-0">
                <ul className="bg-primary-color md:bg-secondary-blue rounded-l-3xl self-center text-xl font-normal px-10 py-10 md:py-20 space-y-10">
                    <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">Most ads on LinkedIn are boring, confusing and not targeted, leading to poor conversion rates and high costs.</li>
                    <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">Which is why the majority of B2B companies spend money without seeing results making it impossible to scale their campaigns.</li>
                    <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">Our agency has unlocked the secret to driving tangible results through LinkedIn ads from executing thousands of successful campaigns.</li>
                </ul>
            </div>
        </div>
    )
}

export default Section2