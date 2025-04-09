import React from 'react'

const Payment_start_page = ({ plan }) => {
    const handlePayNow = () => {
        // Replace this alert with your actual payment processing logic
        alert(`Proceeding to payment for the ${plan.name} plan at $${plan.price}`);
        // Optionally you could navigate further with router.push(...)
    };
    return (
        <div className="min-h-screen bg-primary-color flex items-center justify-center p-6">
            <div className="bg-white shadow-lg p-8 max-w-2xl w-full rounded-2xl">
                <h1 className="text-3xl font-bold mb-6 text-center">{plan.name} Plan</h1>
                <div className="text-center mb-6">
                    <span className="text-2xl font-semibold text-blue-600">${plan.price}</span>
                </div>
                <h2 className="text-2xl font-semibold mb-4">Features:</h2>
                <ul className="mb-6 space-y-2">
                    {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                            <span className={feature.available ? "text-blue-500" : "text-red-500"}>
                                {feature.available ? "✔️" : "❌"}
                            </span>
                            <span>{feature.name}</span>
                        </li>
                    ))}
                </ul>
                <div className="flex justify-center">
                    <button
                        onClick={handlePayNow}
                        className="bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-2 px-4 rounded"
                    >
                        Pay Now
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Payment_start_page