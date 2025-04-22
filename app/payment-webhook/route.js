// app/api/payment-webhook/route.js
import { NextResponse } from 'next/server';
import { savePaymentData } from '@/utils/firebase';

export async function POST(request) {
    try {
        const webhookData = await request.json();

        // Verify webhook signature (recommended for production)
        // This is a simplified example - in production, you should verify
        // the signature provided by Cashfree in the headers

        const { order_id, transaction_id, transaction_status, transaction_amount } = webhookData;

        if (transaction_status === 'SUCCESS') {
            // Save payment data to Firebase
            await savePaymentData({
                orderId: order_id,
                transactionId: transaction_id,
                amount: transaction_amount,
                status: transaction_status,
                timestamp: new Date().toISOString(),
                receipt: webhookData.transaction_receipt || null,
                // Additional data as needed
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error processing webhook:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to process webhook' },
            { status: 500 }
        );
    }
}