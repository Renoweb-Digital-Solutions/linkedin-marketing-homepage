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
            <Headings classname="px-5 md:px-0">This is NOT a copy-paste content system.</Headings>

            <p className='text-primary-color text-2xl text-center font-semibold mt-10'>This is a TSS-backed (Total Selling Solutions) masterclass that teaches you:</p>

            <div className="flex flex-col md:flex-row mt-5 md:mt-10 items-center justify-center space-y-10 md:space-x-10 py-10">
                <Circles heading="Clarity" desc="On what kind of content actually works for your brand & business." />
                <Circles heading="Positioning" desc="That ties your offer to your story without sounding pushy" />
                <Circles heading="A Framework" desc="To create magnetic content in minutes, not hours" />
                <Circles heading="Lead-gen Systems" desc="That trigger DMs from investors, prospects, podcast hosts & more." />
            </div>
        </div>
    )
}

export default Sections4