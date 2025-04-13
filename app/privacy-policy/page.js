import PrivacyPolicy from '@/components/PrivacyPolicy';
import React from 'react'

export const metadata = {
    title: 'Privacy Policy | Renoweb Digital Solutions',
    description: 'Privacy Policy for Renoweb Digital Solutions',
};


const PrivacyPolicyPage = () => {
    return (
        <main className="py-12 min-h-screen mx-auto">
            <PrivacyPolicy />
        </main>
    )
}

export default PrivacyPolicyPage