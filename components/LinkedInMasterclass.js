import { PiFireSimpleFill } from "react-icons/pi";

export default function LinkedInMasterclass() {
    return (
        <div className="w-full bg-[#fffbef] py-16 px-4 mt-20">
            <div className="max-w-4xl mx-auto text-center">
                {/* Header Section */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-blue">


                        Introducing: LinkedIn Masterclass for Founders

                    </h2>
                    <h3 className="text-xl md:text-2xl mt-4 font-semibold text-secondary-blue">
                        Build Your Personal Brand. Generate Inbound Leads. Grow With Authority.
                    </h3>
                </div>

                {/* Main Content Box */}
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-[#2768e5]/20">
                    <p className="text-lg mb-8">
                        This isn&#39;t another motivational &quot;you-got-this&quot; session. This is a
                        <span className="font-bold text-[#003fb9]"> 3-Hour+ Live Tactical Masterclass </span>
                        designed
                        <span className="font-bold text-[#003fb9]"> exclusively for founders </span>
                        — whether you&apos;re bootstrapped, pre-seed, or scaling.
                    </p>

                    <h4 className="text-xl font-bold text-[#003fb9] mb-6">We&apos;ll help you:</h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                        <div className="bg-[#fffbef] p-6 rounded-xl flex items-start border border-[#2768e5]/20">
                            <div className="mr-4 mt-1">
                                <svg className="w-6 h-6 text-[#2768e5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="text-[#003fb9] font-medium">🎯 Unlock your authentic voice</span>
                            </div>
                        </div>

                        <div className="bg-[#fffbef] p-6 rounded-xl flex items-start border border-[#2768e5]/20">
                            <div className="mr-4 mt-1">
                                <svg className="w-6 h-6 text-[#2768e5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="text-[#003fb9] font-medium">🔥 Craft content that actually converts</span>
                            </div>
                        </div>

                        <div className="bg-[#fffbef] p-6 rounded-xl flex items-start border border-[#2768e5]/20">
                            <div className="mr-4 mt-1">
                                <svg className="w-6 h-6 text-[#2768e5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="text-[#003fb9] font-medium">🧲 Turn LinkedIn into an inbound lead magnet</span>
                            </div>
                        </div>

                        <div className="bg-[#fffbef] p-6 rounded-xl flex items-start border border-[#2768e5]/20">
                            <div className="mr-4 mt-1">
                                <svg className="w-6 h-6 text-[#2768e5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="text-[#003fb9] font-medium">📈 Build a content engine you don&apos;t have to micromanage</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10">
                        <button className="bg-[#003fb9] hover:bg-[#2768e5] text-white font-bold py-4 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
                            Reserve Your Spot Now
                        </button>
                        <p className="text-sm text-gray-500 mt-4">Limited seats available for focused attention</p>
                    </div>
                </div>
            </div>
        </div>
    );
}