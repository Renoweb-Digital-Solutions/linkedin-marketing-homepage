import Headings from './shared/Headings'

const Circles = ({ heading, desc }) => {
    return (
        <div className="relative bg-purple-50 rounded-full flex justify-center items-center text-center p-5 shadow-xl h-[300px] w-[300px] border-7 border-[#87ADF8]">
            <div className="self-center">
                <h3 className='text-[#2768E5] font-extrabold mb-5'>{heading}</h3>
                <p className='text-[#2768E5]'>{desc}</p>
            </div>
        </div>
    )
}

const Sections4 = () => {
    return (
        <div className='py-20'>
            <Headings classname="px-5 md:px-0">Predictably scale growth on LinkedIn</Headings>

            <div className="flex flex-col md:flex-row mt-5 md:mt-10 items-center justify-center space-y-10 md:space-x-10 py-10">
                <Circles heading="Exact Targeting Filters" desc="Attract specific decision makers with extremely precise LinkedIn targeting." />
                <Circles heading="Custom Lead Magnets" desc="Increase conversion rates with effective lead magnets and irresistible tripwires." />
                <Circles heading="Automated Funnels" desc="Streamline and scale your funnel with self-service bookings and automations." />
            </div>
        </div>
    )
}

export default Sections4