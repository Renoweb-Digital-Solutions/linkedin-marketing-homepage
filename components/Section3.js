import BYSButton from "./shared/BYSButton"
import Headings from "./shared/Headings"

const HowWeExecute = ({ heading, desc, number }) => {
    return (
        <div className="flex flex-row space-x-5 md:space-x-10 px-5 md:px-0">
            <div className="flex-col ">
                <h1 className="text-primary-color bg-[#1901A3] text-3xl md:text-5xl font-extrabold p-4 border-8 border-[#87ADF8] rounded-2xl">{number}</h1>
                {number !== "5" && <div className="w-1 h-15 bg-gray-400 mx-auto" />}
            </div>
            <div className="text-primary-color flex flex-col">
                <div className=" md:my-4">
                    <h3 className="font-semibold">{heading}</h3>
                    {desc.split('<br />').map((line, index) => (
                        <p key={index} className="font-extralight">{line.trim()}</p>
                    ))}
                </div>
            </div >

        </div >
    )
}

const Section3 = () => {
    return (
        <>
            <div className=" flex justify-center">
                <BYSButton />
            </div>
            <Headings classname="px-5 md:px-0">What You’ll Master in 180+ Minutes:</Headings>

            <div className="flex flex-col mt-10">
                <div className="self-center">
                    <HowWeExecute number="1" heading="The Founder Content Formula" desc="A plug-and-play, no-fluff system to build content pillars <br /> that sell your offer without sounding like a sales rep." />

                    <HowWeExecute number="2" heading=" Brand Voice Engineering" desc="Discover your founder tone — the one that’s honest, <br /> credible, and powerful enough to build trust instantly." />
                    <HowWeExecute number="3" heading="Positioning Power Moves" desc="Position your product/service inside your content  <br /> without ever needing a CTA" />
                    <HowWeExecute number="4" heading="DM Magnet Tactics" desc="Convert eyeballs to interest using The Gravity System <br /> for DMs — inbound, not awkward." />
                    <HowWeExecute number="5" heading="7-Day Content Launch Plan" desc="Walk away with your first week’s high-converting content <br /> calendar — custom to your niche." />
                </div>
                <div className="flex justify-center mt-10">
                    <BYSButton />
                </div>
            </div>

        </>
    )
}

export default Section3