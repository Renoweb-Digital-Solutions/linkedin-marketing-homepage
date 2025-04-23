"use client"
import Script from 'next/script';
import React, { useState, useEffect } from 'react';
import { load } from '@cashfreepayments/cashfree-js';


const RegistrationForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [errors, setErrors] = useState({});
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [paymentSessionId, setPaymentSessionId] = useState("");

    var initializeSDK = async function () {
        let cashfree = await load({
            mode: "production"
        });
        return cashfree
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) newErrors.phone = 'Phone number should be 10 digits';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formErrors = validate();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        try {
            const response = await fetch("/payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    order_id: `order_${new Date().getTime()}`,
                    order_amount: 10.0,
                    customer_id: `cust_${new Date().getTime()}_${formData.name}`,
                    phone: formData.phone, // Sample phone number
                    name: formData.name,
                    email: formData.email
                }),
            });

            const data = await response.json();
            if (!data.success) {
                alert("Failed to initiate payment. Please try again.");
                return;
            }

            // Store payment session ID and initiate payment
            localStorage.setItem("paymentData", JSON.stringify({
                paymentSessionId: data.data.payment_session_id,
                orderId: `order_${new Date().getTime()}`,
                customerId: `cust_${new Date().getTime()}_${formData.name}`,
                name: formData.name,
                email: formData.email,
                phone: formData.phone
            }));

            setPaymentSessionId(data.data.payment_session_id);
            initiatePayment(data.data.payment_session_id);
        } catch (err) {
            console.error(err);
            alert('Payment initialization failed!');
        }
    };

    // Listen for Cashfree payment success (this is simulated, you'll replace with webhook/session-based check)
    const initiatePayment = async (sessionId) => {
        const cashfree = await initializeSDK();

        const checkoutOptions = {
            paymentSessionId: sessionId,
            redirectTarget: "_self",  // Redirects to the target URL after payment


        };
        console.log("Starting checkout with options:", checkoutOptions);
        cashfree.checkout(checkoutOptions);
    };

    return (
        <>
            <Script src="https://sdk.cashfree.com/js/v3/cashfree.js" strategy="afterInteractive" />

            <div className="min-h-screen flex items-center justify-center bg-primary-color">
                <div className="w-full max-w-md p-8 rounded-lg shadow-lg bg-white">
                    <h2 className="text-2xl font-bold text-center mb-6 text-primary-blue">Complete Your Registration</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-sm font-medium text-primary-blue mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-secondary-blue'}`}
                                placeholder="Enter your full name"
                            />
                            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-primary-blue mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-secondary-blue'}`}
                                placeholder="Enter your email address"
                            />
                            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                        </div>

                        <div className="mb-6">
                            <label htmlFor="phone" className="block text-sm font-medium text-primary-blue mb-1">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-secondary-blue'}`}
                                placeholder="Enter your phone number"
                            />
                            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                        </div>

                        <div className="flex items-center justify-center">
                            <button
                                type="submit"
                                className="w-full bg-secondary-blue hover:bg-primary-blue text-primary-color font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out flex items-center justify-center"
                            >
                                <span>Proceed to Payment</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 ml-2"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </div>
                    </form>

                    {isPaymentSuccess && (
                        <div className="mt-8 bg-green-50 p-4 border border-green-400 rounded-lg">
                            <h3 className="text-lg font-semibold text-green-700 mb-2">✅ Payment Successful!</h3>
                            <p className="text-sm text-gray-700 mb-1">
                                Join the WhatsApp Group: <a href="https://chat.whatsapp.com/your-link" className="text-blue-600 underline" target="_blank">Click here</a>
                            </p>
                            <p className="text-sm text-gray-700">
                                Download Your Free PDF: <a href="/downloads/guide.pdf" className="text-blue-600 underline" target="_blank">Download Now</a>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default RegistrationForm;
