"use client";

import { pricing_plans } from '@/components/data/pricing_plans';
import Payment_start_page from '@/components/PlanDetailPage/Payment_start_page';
import { useParams, useRouter } from 'next/navigation';
// Adjust the relative path as needed

export default function PlanDetailsPage() {
    // 'id' here corresponds to the dynamic segment in the URL, e.g. "starter" or "scale"
    const { id } = useParams();
    // Find the plan based on the plan name matching the URL id (case-insensitive)
    const plan = pricing_plans.find(
        (p) => p.name.toLowerCase() === id.toLowerCase()
    );

    if (!plan) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="text-xl text-gray-600">Plan not found.</p>
            </div>
        );
    }

    // Handler for the "Pay Now" button


    return (
        <Payment_start_page plan={plan} />
    );
}
