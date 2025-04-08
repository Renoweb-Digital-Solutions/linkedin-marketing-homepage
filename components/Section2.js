const Section2 = () => {
    return (
        <div className="flex flex-row mt-[200px] justify-between space-x-20">
            <div className="self-center py-10 flex justify-center">
                <h1 className="text-secondary-blue text-7xl font-extrabold w-6/12">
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
            <div className="bg-secondary-blue rounded-tl-3xl w-6/12 flex">
                <ul className="self-center text-white text-xl font-normal px-10 py-20 space-y-10">
                    <li className="w-8/12 pl-10">Most ads on LinkedIn are boring, confusing and not targeted, leading to poor conversion rates and high costs.</li>
                    <li className="w-8/12 pl-10">Which is why the majority of B2B companies spend money without seeing results making it impossible to scale their campaigns.</li>
                    <li className="w-8/12 pl-10">Our agency has unlocked the secret to driving tangible results through LinkedIn ads from executing thousands of successful campaigns.</li>
                </ul>
            </div>
        </div>
    )
}

export default Section2