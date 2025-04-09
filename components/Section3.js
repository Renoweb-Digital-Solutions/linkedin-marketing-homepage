import Headings from "./shared/Headings"

const HowWeExecute = ({ heading, desc, number }) => {
    return (
        <div className="flex flex-row space-x-5 md:space-x-10 px-5 md:px-0">
            <div className="flex-col ">
                <h1 className="text-primary-color bg-[#1901A3] text-3xl md:text-5xl font-extrabold p-4 border-8 border-[#87ADF8] rounded-2xl">{number}</h1>
                {number !== "4" && <div className="w-1 h-20 bg-gray-400 mx-auto" />}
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
                <button className="my-7 mb-30 px-20 py-3 bg-primary-color text-primary-blue rounded-2xl text-2xl font-bold hover:bg-primary-blue hover:text-primary-color hover:cursor-pointer duration-150 ease-in"><a href="#Pricing">Get started</a></button>
            </div>
            <Headings classname="px-5 md:px-0">How we execute high performing <br /> LinkedIn ad campaigns.</Headings>

            <div className="flex flex-col mt-20">
                <div className="self-center">
                    <HowWeExecute number="1" heading="Step 1:Identify your ideal customer" desc="First, we'll learn about your business, best clients, and campaign goals to <br /> segment your target audiences for better personalization." />

                    <HowWeExecute number="2" heading="Step 2: Write & design your ads" desc="Our creative team will write persuasive ad copy and design high <br /> performing creatives that aligns with your brand." />
                    <HowWeExecute number="3" heading="Step 3: Launch your ad campaigns" desc="Then, we'll build your funnel with multiple ad types, retargeting <br /> campaigns, automated email follow-ups and CRM integrations." />
                    <HowWeExecute number="4" heading="Step 4: Optimize to scale your results" desc="Lastly, we A/B test the lowest performing ads with fresh creatives & <br /> schedule regular strategy calls to maximize conversions at scale." />
                </div>

            </div>

        </>
    )
}

export default Section3