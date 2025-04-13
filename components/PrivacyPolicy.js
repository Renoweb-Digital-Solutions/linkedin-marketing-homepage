"use client";
import { useState, useRef, useEffect } from 'react';
import privacyPolicyData from './data/privacy-policy-data';
import Link from 'next/link';

export default function PrivacyPolicy() {
    const [expandedSections, setExpandedSections] = useState({});
    const [initialRender, setInitialRender] = useState(true);
    const contentRefs = useRef({});

    // Initialize all sections as expanded on component mount
    useEffect(() => {
        const initialExpandState = {};
        privacyPolicyData.sections.forEach(section => {
            initialExpandState[section.id] = true;
        });
        setExpandedSections(initialExpandState);
        setInitialRender(false);
    }, []);

    const toggleSection = (sectionId) => {
        setExpandedSections(prev => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }));
    };

    // Helper function to set content refs
    const setContentRef = (id, el) => {
        if (el && !contentRefs.current[id]) {
            contentRefs.current[id] = el;
        }
    };

    return (
        <div className="w-10/12 md:w-9/12 lg:w-6/12 mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8">{privacyPolicyData.introduction.title}</h1>
            <p className="text-sm text-gray-600 text-right mb-6">Last updated: {privacyPolicyData.lastUpdated}</p>

            <div className="mb-8">
                {privacyPolicyData.introduction.content.map((paragraph, idx) => (
                    <p key={idx} className="mb-4 text-gray-700">{paragraph}</p>
                ))}
            </div>

            {!initialRender && privacyPolicyData.sections.map((section) => {
                const isExpanded = expandedSections[section.id];

                return (
                    <div key={section.id} className="mb-8 border-b pb-6 text-gray-600">
                        <button
                            onClick={() => toggleSection(section.id)}
                            className="flex justify-between items-center cursor-pointer w-full text-left"
                            aria-expanded={isExpanded}
                        >
                            <h2 className="text-gray-800 text-2xl font-semibold mb-4">{section.title}</h2>
                            <span className={`text-blue-600 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}>
                                ▼
                            </span>
                        </button>

                        <div
                            ref={(el) => setContentRef(section.id, el)}
                            className={`overflow-hidden transition-all duration-300 ease-in-out`}
                            style={{
                                maxHeight: isExpanded ? `${contentRefs.current[section.id]?.scrollHeight}px` : '0px',
                                opacity: isExpanded ? 1 : 0,
                                visibility: isExpanded ? 'visible' : 'hidden'
                            }}
                        >
                            <div className="pl-2">
                                {section.content && section.content.map((paragraph, idx) => (
                                    <p key={idx} className="mb-4 text-gray-700">{paragraph}</p>
                                ))}

                                {section.definitions && (
                                    <dl className="mt-4 space-y-4">
                                        {section.definitions.map((def, idx) => (
                                            <div key={idx} className="mb-3">
                                                <p className="font-bold text-gray-800">
                                                    {def.term}{" "}
                                                    <span className="mt-1 text-gray-700 font-normal">{def.definition}</span>
                                                </p>
                                            </div>
                                        ))}
                                    </dl>
                                )}

                                {section.listItems && (
                                    <ul className="list-disc pl-6 mt-2 mb-4 space-y-2">
                                        {section.listItems.map((item, idx) => (
                                            <li key={idx} className="text-gray-700">
                                                {typeof item === 'object' ? (
                                                    <>
                                                        <span className="font-medium">{item.title}.</span> {item.description}
                                                    </>
                                                ) : (
                                                    item
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {section.sharingPurposes && (
                                    <>
                                        <p className="mb-2 font-medium">We may share your personal information in the following situations:</p>
                                        <ul className="list-disc pl-6 mt-2 mb-4 space-y-2">
                                            {section.sharingPurposes.map((purpose, idx) => (
                                                <li key={idx} className="text-gray-700">{purpose}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}

                                {section.contactMethods && (
                                    <ul className="mt-2 space-y-2">
                                        {section.contactMethods.map((method, idx) => (
                                            <li key={idx} className="text-gray-700">
                                                <span className="font-medium">{method.method}:</span> {method.details}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {section.subsections && section.subsections.map((subsection) => (
                                    <div key={subsection.id} className="mt-6 mb-4 pl-4 border-l-2 border-gray-200">
                                        <h3 className="text-xl mb-3 text-gray-800 font-bold">{subsection.title}</h3>
                                        {subsection.content.map((paragraph, idx) => (
                                            <p key={idx} className="mb-3 text-gray-700">{paragraph}</p>
                                        ))}

                                        {subsection.listItems && (
                                            <ul className="list-disc pl-6 mt-2 mb-4 space-y-2">
                                                {subsection.listItems.map((item, idx) => (
                                                    <li key={idx} className="text-gray-700">
                                                        {typeof item === 'object' ? (
                                                            <>
                                                                <span className="font-medium">{item.title}.</span> {item.description}
                                                            </>
                                                        ) : (
                                                            item
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {subsection.additionalContent && subsection.additionalContent.map((paragraph, idx) => (
                                            <p key={idx} className="mt-3 text-gray-700">{paragraph}</p>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
            <h2 className="text-gray-800 text-xl font-semibold mb-2">Contact Us</h2>
            <p>Questions about the Terms of Service should be sent to us at <Link href="mailto:tryrenowebhq@gmail.com" className="text-[#3877F0] font-extrabold">tryrenowebhq@gmail.com</Link>.
            </p>
        </div>
    );
}