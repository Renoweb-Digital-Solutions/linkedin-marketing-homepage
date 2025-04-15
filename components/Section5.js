import React from 'react'
import Headings from './shared/Headings'

const forItems = [
    "Founders who want to <strong>generate leads without ads or cold DMs</strong>",
    "B2B consultants/agency owners ready to <strong>build content systems</strong>",
    "SaaS/product founders who want <strong>LinkedIn as their #1 sales channel</strong>",
    "Solopreneurs scaling their brand without burning out on content",
    "Anyone who's tried \"posting consistently\" but <strong>got no ROI</strong>"
];

const notForItems = [
    "People looking for \"viral\" without <strong>valuable</strong>",
    "Those who think Instagram is enough for B2B credibility",
    "Anyone <em>not instantly looking</em> to scale their LinkedIn presence",
    "Founders who don't want <strong>inbound leads or strategic visibility</strong>",
    "Those chasing aesthetics over authenticity",
    "People looking for a quick hack (this is a real growth engine, not a cheat code)"
];

const Section5 = () => {
    return (
        <div>
            <Headings>Who This Is For</Headings>
            <div className="w-full max-w-6xl mx-auto my-20 px-4">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* WHO THIS IS FOR */}
                    <div className="w-full md:w-1/2 bg-white rounded-xl shadow-lg overflow-hidden ">
                        <div className="bg-blue-600 py-4 px-6">
                            <h2 className="text-xl font-bold text-white text-center">Who This Is For</h2>
                        </div>
                        <div className="p-6">
                            <ul className="space-y-4">
                                {forItems.map((item, index) => (
                                    <li key={`for-${index}`} className="flex items-start">
                                        <div className="flex-shrink-0 mt-1">
                                            <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="ml-3" dangerouslySetInnerHTML={{ __html: item }}></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* WHO THIS IS NOT FOR */}
                    <div className="w-full md:w-1/2 bg-white rounded-xl shadow-lg overflow-hidden ">
                        <div className="bg-red-600 py-4 px-6">
                            <h2 className="text-xl font-bold text-white text-center">Who This Is NOT For</h2>
                        </div>
                        <div className="p-6">
                            <ul className="space-y-4">
                                {notForItems.map((item, index) => (
                                    <li key={`not-for-${index}`} className="flex items-start">
                                        <div className="flex-shrink-0 mt-1">
                                            <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <span className="ml-3" dangerouslySetInnerHTML={{ __html: item }}></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section5