import { overview, termsData } from '@/components/data/termsData'
import Link from 'next/link';
import React from 'react'



const TermsAndConditions = () => {
    const formatTextWithNewlines = (text) => {
        return text.split('\n').map((line, index) => (
            <React.Fragment key={index}>
                {line}
                <br />
            </React.Fragment>
        ));
    };

    return (
        <>
            <div className="mx-auto w-9/12 md:w-10/12 lg:w-6/12 py-10">
                <h1 className="text-center font-bold text-3xl my-20 text-gray-900">TERMS AND CONDITIONS OF SERVICE</h1>
                <h2 className='text-2xl font-bold my-5 text-gray-800'>Overview</h2>
                <p className='my-5 text-gray-700'>{formatTextWithNewlines(overview)}</p>

                {termsData.map((section, index) => (
                    <div key={index} className="mb-6">
                        <h2 className="text-xl font-semibold mb-2 text-gray-800">{section.title}</h2>

                        {section.isList ? (
                            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                {section.content.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-700">
                                {formatTextWithNewlines(section.content)}
                            </p>
                        )}
                    </div>
                ))}


                <h2 className="text-xl font-semibold mb-2 text-gray-800">Contact Us</h2>
                <p>Questions about the Terms of Service should be sent to us at <Link href="mailto:zg6yj@example.com" className="text-[#3877F0] font-extrabold">tryrenowebhq@gmail.com</Link>.
                </p>
            </div>
        </>
    )
}

export default TermsAndConditions