const Section2 = () => {
    return (
        <>
            <div className="mt-[100px] md:mt-[100px]">

                <h1 className="mb-20 text-primary-blue text-3xl md:text-4xl font-bold text-center">You&apos;re a founder, not a full-time content creator.</h1>
                <div className="flex flex-col md:flex-row  justify-between md:space-x-20">
                    <div className="md:self-center py-10 flex md:justify-center bg-secondary-blue md:bg-primary-color text-primary-color md:text-secondary-blue rounded-r-3xl w-11/12 md:w-auto pr-5 md:pr-0">
                        <h1 className="ml-10 md:ml-0  text-4xl md:text-5xl lg:text-5xl font-extrabold  md:w-6/12">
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
                            You&apos;re juggling investor calls, team standups, <br />product sprints, customer issues — <br /> and somewhere in between, you&apos;re told: <br /> shouldn&rsquo;t be difficult and <br />  <span className="italic">&quot;You should post on LinkedIn.&quot;</span>
                        </h1>
                    </div>
                    <div className="bg-secondary-blue  text-secondary-blue md:rounded-tl-3xl md:text-primary-color md:w-6/12 flex md:my-0 relative">
                        <ul className="bg-primary-color md:bg-secondary-blue rounded-l-3xl self-center text-xl font-normal px-10 py-10 md:py-20 space-y-10">
                            <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">You don’t know what to post without sounding fake.
                            </li>
                            <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">You don’t know how to tie your content to your business goals.</li>
                            <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">Your LinkedIn feels like a ghost town — not a lead-gen magnet.
                            </li>
                            <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">You’ve hired coaches who sold you Canva templates disguised as “strategy.”
                            </li>
                            <li className="w-11/12 md:w-8/12 text-center md:text-left md:pl-10">You’ve seen others grow… but have no clue where to even start.
                            </li>
                        </ul>
                        <p className="hidden md:block absolute bottom-2 right-0 text-2xl font-semibold px-10 pb-10">It’s time to change that.
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Section2