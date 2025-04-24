// app/payment-success/page.jsx
"use client"
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { saveUserDataToFirebase } from '@/utils/firebase';
import { sendConfirmationEmail } from '@/utils/emailService';

export default function PaymentSuccess() {
    const [userData, setUserData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    console.log("rendered")

    useEffect(() => {
        // Inject Meta Pixel
        !(function (f, b, e, v, n, t, s) {
            if (f.fbq) return;
            n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = true;
            n.version = '2.0';
            n.queue = [];
            t = b.createElement(e);
            t.async = true;
            t.src = v;
            s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

        window.fbq('init', '1817436705724274');
        window.fbq('track', 'Purchase');
        // Get payment data from localStorage
        const storedData = localStorage.getItem('paymentData');
        console.log("Stored data:", storedData);
        if (storedData) {
            const parsedData = JSON.parse(storedData);
            setUserData(parsedData);

            // Save to Firebase
            saveUserDataToFirebase(parsedData)
                .then(docRef => {
                    console.log("Document saved with ID: ", docRef.id);
                    // Send confirmation email
                    // return sendConfirmationEmail(parsedData);
                    return fetch('/send-email', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(parsedData),
                    });
                })
                .then(() => {
                    console.log("Email sent successfully");
                })
                .catch(error => {
                    console.error("Error processing payment success:", error);
                })
                .finally(() => {
                    setIsLoading(false);
                });
        } else {
            setIsLoading(false);
        }
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-primary-color">
                <div className="w-12 h-12 border-4 border-secondary-blue border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!userData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-primary-color">
                <div className="w-full max-w-md p-8 rounded-lg shadow-lg bg-white text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">No Payment Data Found</h2>
                    <p className="mb-6 text-gray-700">We couldn't find your payment information. Please try again or contact support.</p>
                    <Link href="/" className="bg-secondary-blue hover:bg-primary-blue text-primary-color font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out">
                        Return to Registration
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-primary-color p-4">
            <noscript>
                <img height="1" width="1" style={{ display: 'none' }} src="https://www.facebook.com/tr?id=1817436705724274&ev=PageView&noscript=1" />
            </noscript>

            <div className="w-full max-w-md p-8 rounded-lg shadow-lg bg-white text-center">
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-green-600 mb-2">Payment Successful!</h2>
                <p className="text-lg text-gray-700 mb-6">Thank you, {userData?.name}! Your registration is complete.</p>

                <div className="space-y-6">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <h3 className="font-semibold text-primary-blue mb-2">Receipt Details</h3>
                        <p className="text-sm text-gray-700">Order ID: {userData?.orderId || "N/A"}</p>
                        <p className="text-sm text-gray-700">Amount: ₹{99}.00</p>
                        <p className="text-sm text-gray-700">Date: {new Date().toLocaleDateString()}</p>
                    </div>

                    <div className="space-y-3">
                        <a
                            href="https://chat.whatsapp.com/GiS1Y8fURoJ2hxn0W55Uyj"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out flex items-center justify-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                            </svg>
                            Join WhatsApp Community
                        </a>

                        <a
                            href="https://docs.google.com/document/d/1cWZ85Dlsec4DNwgUASVUIG0nvTnr372L/edit?usp=drivesdk&ouid=115008977691876692364&rtpof=true&sd=true"
                            target='_blank'
                            className="w-full bg-secondary-blue hover:bg-primary-blue text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out flex items-center justify-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Download Free Resources
                        </a>

                        <a
                            href="https://us06web.zoom.us/meeting/register/nQwCKdqASW6BSGn6MIoVPg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out flex items-center justify-center mt-3"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 mr-2"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M9 3.75v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0zm6.75 12.75v3.75a.75.75 0 01-1.5 0v-3.75a.75.75 0 011.5 0zm-9-6.75v10.5a.75.75 0 01-1.5 0V9.75a.75.75 0 011.5 0zm12 0v10.5a.75.75 0 01-1.5 0V9.75a.75.75 0 011.5 0z" />
                            </svg>
                            Register for Zoom Meeting
                        </a>

                        <Link
                            href="/"
                            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out flex items-center justify-center"
                        >
                            Return to Home
                        </Link>
                    </div>
                </div>

                <div className="mt-8 text-sm text-gray-600">
                    <p>A confirmation email has been sent to {userData?.email}</p>
                </div>
            </div>
        </div>
    );
}