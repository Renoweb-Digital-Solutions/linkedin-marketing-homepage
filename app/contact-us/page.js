import Link from "next/link"

const ContactUs = () => {
    return (
        <div className="flex h-screen flex-col justify-center">
            <div className="bg-blue-100 text-primary-blue mx-auto items-center w-full max-w-md p-8 flex flex-col justify-center rounded-xl shadow-lg">
                <div className="mx-auto space-y-4 text-center">
                    <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

                    <div className="flex items-center mb-4">
                        <div className="bg-blue-200 p-3 rounded-full mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <p className="text-sm text-blue-700">E-Mail</p>
                            <p className="font-bold">
                                <Link href="mailto:tryrenowebhq@gmail.com">tryrenowebhq@gmail.com</Link>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center mb-4">
                        <div className="bg-blue-200 p-3 rounded-full mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <p className="text-sm text-blue-700">Phone</p>
                            <p className="font-bold">+91 90384 67751</p>
                        </div>
                    </div>

                    <div className="flex items-center mb-4">
                        <div className="bg-blue-200 p-3 rounded-full mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <p className="text-sm text-blue-700">Website</p>
                            <p className="font-bold">
                                <a href="https://renowebhq.com/" target="_blank" rel="noopener noreferrer">renowebhq.com</a>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center mt-6">
                        <div className="bg-blue-200 p-3 rounded-full mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <p className="text-sm text-blue-700">Address</p>
                            <p className="font-medium">63/T Bama Charan Roy Road</p>
                            <p className="font-medium">Behala, Kolkata 700034</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactUs