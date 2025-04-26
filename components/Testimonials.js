import Head from "next/head";
import Headings from "./shared/Headings";
import InfiniteSlider from "./shared/InfiniteSlider";

const testimonials = [
    {
        quote: "We went from 2 DMs a month to 11 high-quality inbound leads in just 3 weeks. That too without selling anything directly.",
        author: "Megha",
        role: "B2B Agency Founder"
    },
    {
        quote: "This is the ONLY training that respects a founder's brain. It gave me real clarity, fast.",
        author: "Varun",
        role: "SaaS Founder"
    },
    {
        quote: "The Gravity System changed everything. I used to overthink comments. Now I use them to build leads + authority.",
        author: "Shweta",
        role: "LinkedIn Coach + Tech CEO"
    }
];

const testimonialImages = [
    "/testimonials/testimonial_1.png",
    "/testimonials/testimonial_2.png",
    "/testimonials/testimonial_3.png",
    "/testimonials/testimonial_4.png",
    "/testimonials/testimonial_5.png",
]
export default function Testimonials() {

    return (
        <>
            <div className="w-full py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <Headings>Testimonials</Headings>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-10">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="border-2 border-[#2768e5] rounded-xl overflow-hidden shadow-lg bg-primary-color">
                                {/* Quote mark */}
                                <div className="relative pt-12 px-6 pb-16">
                                    <svg className="absolute top-4 left-4 w-12 h-12 text-[#2768e5]/20" fill="currentColor" viewBox="0 0 32 32">
                                        <path d="M10,8H6a2,2,0,0,0-2,2v4a2,2,0,0,0,2,2h4v6H6a6,6,0,0,1-6-6V10A6,6,0,0,1,6,4h4Zm14-4H20a6,6,0,0,0-6,6v10a6,6,0,0,0,6,6h4a2,2,0,0,0,2-2V14H22a2,2,0,0,1-2-2V10a2,2,0,0,1,2-2h4Z" />
                                    </svg>

                                    {/* Testimonial text */}
                                    <p className="text-[#003fb9] font-medium text-lg my-6 relative z-10">
                                        &quot;{testimonial.quote}&quot;
                                    </p>

                                    {/* Divider */}
                                    <div className="w-16 h-1 bg-[#2768e5] mb-4"></div>

                                    {/* Author info */}
                                    <div className="absolute bottom-6 left-6">
                                        <p className="font-bold text-[#003fb9]">{testimonial.author}</p>
                                        <p className="text-[#2768e5] text-sm">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="my-10">
                    <InfiniteSlider images={testimonialImages} speed={20} small={true} />
                </div>
            </div>

            <div className="w-full py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Main Heading */}
                    <Headings>
                        Ready to Turn Your LinkedIn into a Lead Engine?
                    </Headings>

                    {/* Content Container */}
                    <div className="bg-white border-2 border-[#2768e5] rounded-2xl p-8 md:p-12 shadow-lg mt-10">
                        <p className="text-lg mb-6">
                            This masterclass isn&apos;t about content for the sake of content.
                        </p>

                        <p className="text-xl mb-8">
                            It&apos;s about <span className="font-bold text-[#003fb9]">growing your business</span> through the most <span className="font-bold text-[#003fb9]">credible founder channel</span> in the world — LinkedIn.
                        </p>

                        <div className="py-6 px-4 bg-[#fffbef] rounded-xl mb-8">
                            <p className="text-xl text-[#003fb9] font-medium">
                                Your voice. Your story. Your inbound growth strategy.
                            </p>
                            <p className="text-xl text-[#003fb9] font-bold mt-2">
                                All aligned, all automated — all yours.
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6 mt-8">
                            <button className="bg-[#003fb9] hover:bg-[#2768e5] text-white font-bold py-4 px-8 rounded-full shadow-lg transition duration-300 w-full md:w-auto">
                                Join the Masterclass
                            </button>

                        </div>

                        {/* Social Proof */}
                        <div className="mt-10 pt-6 border-t border-gray-200">
                            <p className="text-gray-600 text-sm">
                                Trusted by 500+ founders from bootstrapped to Series B
                            </p>

                            <div className="flex justify-center items-center mt-4 space-x-6">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-12 h-12 bg-gray-200 rounded-full"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}