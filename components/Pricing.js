import { pricing_plans } from "./data/pricing_plans"
import Headings from "./shared/Headings"

const Pricing = () => {
    return (
        <div className="py-10" id="Pricing">
            <Headings>Pricing</Headings>

            <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-8">
                {pricing_plans.map((plan, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-lg rounded-2xl p-6 w-[320px] transition-all hover:scale-105 duration-300"
                    >
                        <h2 className="text-2xl font-bold text-center mb-4">{plan.name}</h2>
                        <p className="text-center text-3xl font-semibold text-blue-600 mb-6">
                            ${plan.price} <span className="text-sm text-gray-500">/mo</span>
                        </p>

                        <ul className="space-y-3">
                            {plan.features.map((feature, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-2 text-sm text-gray-700"
                                >
                                    <span className={feature.available ? "text-blue-500" : "text-red-500"}>
                                        {feature.available ? "✔️" : "❌"}
                                    </span>
                                    <span>{feature.name}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-6">
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition cursor-pointer">
                                Get Started
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="my-20 py-5">

                <Headings classname="px-5 md:px-0">The performance LinkedIn ads agency <br /> that moves fast & drives results</Headings>
            </div>
        </div>
    )
}

export default Pricing