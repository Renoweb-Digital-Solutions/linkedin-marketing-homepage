// lib/email.js
import PaymentConfirmationEmail from '@/components/emails/PaymentConfirmationEmail';
import { Resend } from 'resend';

const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

export async function sendConfirmationEmail(userData) {
    try {
        const { name, email, orderDetails } = userData;

        const data = await resend.emails.send({
            from: 'LinkedIn Reno Masterclass gourab.renoweb.ceo@gmail.com',
            to: "samareshmail679@gmail.com",
            subject: 'Payment Confirmation - Your Registration is Complete!',
            react: PaymentConfirmationEmail({
                name,
                email,
                orderId: orderDetails?.order_id || 'N/A',
                amount: orderDetails?.order_amount || 10,
                date: new Date().toLocaleDateString(),
                whatsappLink: 'https://chat.whatsapp.com/your-link',
                pdfLink: 'https://yourwebsite.com/downloads/guide.pdf'
            }),
        });

        return data;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
}