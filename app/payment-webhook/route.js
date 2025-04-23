// app/api/payment-webhook/route.js
import { NextResponse } from 'next/server';
import { saveUserDataToFirebase } from '@/lib/firebase';
import { sendConfirmationEmail } from '@/lib/email';

export async function POST(req) {
    try {
        const payload = await req.json();

        // Verify the signature (implement this according to Cashfree docs)
        // const isValid = verifyCashfreeSignature(payload, req.headers.get('x-webhook-signature'));
        // if (!isValid) {
        //   return NextResponse.json({ success: false, message: 'Invalid signature' }, { status: 400 });
        // }

        // Only process successful payments
        if (payload.data.payment.payment_status === 'SUCCESS') {
            // Get order data from Cashfree payload
            const orderData = payload.data.order;
            const customerData = payload.data.customer_details;

            // Format the data for Firebase and email
            const userData = {
                name: customerData.customer_name,
                email: customerData.customer_email,
                phone: customerData.customer_phone,
                orderDetails: {
                    order_id: orderData.order_id,
                    order_amount: orderData.order_amount,
                    payment_id: payload.data.payment.cf_payment_id,
                },
                timestamp: new Date().toISOString(),
            };

            // Save to Firebase
            await saveUserDataToFirebase(userData);

            // Send confirmation email
            await sendConfirmationEmail(userData);

            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ success: true, message: 'Webhook received but not processed' });
    } catch (error) {
        console.error('Error processing webhook:', error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}