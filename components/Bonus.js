import BYSButton from "./shared/BYSButton";

export default function Bonus() {
    const bonusItems = [
        { title: "Foundational Frameworks for LinkedIn Personal Brand Growth", value: "₹2,000" },
        { title: "AI Prompts Bundle for ICP Building + Market Research", value: "₹1,000" },
        { title: "AI Prompts for Content Creation + Systems", value: "₹3,000" },
        { title: "100 Viral Hook Templates", value: "₹5,000" },
        { title: "Charismatic Comment Framework", value: "₹5,000" },
        { title: "Content Churner Pro (Build 30+ Posts in 1 Hour)", value: "₹3,000" },
        { title: "10 Storytelling Frameworks Tailored for Founders", value: "₹2,000" },
        { title: "The Gravity System: DM Frameworks That Attract", value: "₹5,000" }
    ];

    return (
        <div className="w-full bg-[#fffbef] py-16 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-block bg-primary-blue text-white px-6 py-3 rounded-lg transform rotate-2 mb-4">
                        <h2 className="text-2xl md:text-3xl font-bold">BONUS WORTH ₹26,000</h2>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-primary-blue">FREE if You Join This Masterclass</h3>
                    <p className="mt-4 text-lg text-gray-700">These aren&apos;t fillers. These are founder-approved digital assets you can use instantly:</p>
                </div>

                {/* Bonus Items Container */}
                <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-secondary-blue">
                    <div className="space-y-4">
                        {bonusItems.map((item, index) => (
                            <div key={index} className="flex items-center p-4 border-b border-gray-100 last:border-0">
                                <div className="w-2 h-2 bg-secondary-blue rounded-full mr-3"></div>
                                <div className="flex-grow">
                                    <p className="font-medium text-primary-blue">{item.title}</p>
                                </div>
                                <div className="ml-4">
                                    <span className="bg-[#fffbef] text-primary-blue px-3 py-1 rounded-full font-bold">{item.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Total Value Banner */}
                    <div className="mt-8 bg-secondary-blue/10 p-4 rounded-xl flex flex-col md:flex-row justify-between items-center">
                        <div className="font-bold text-xl text-primary-blue mb-3 md:mb-0">
                            Total Bonus Value: <span className="text-2xl">₹26,000</span>
                        </div>
                        <div className="text-primary-blue font-bold">
                            Yours Free <span className="text-sm font-normal italic">(Only when you attend the full masterclass.)</span>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-8 text-center">
                        <button className="bg-primary-blue hover:bg-secondary-blue text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 flex items-center mx-auto">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Claim Your Bonus Package Now
                        </button>
                    </div>
                </div>
            </div>
            <BYSButton />
        </div>
    );
}