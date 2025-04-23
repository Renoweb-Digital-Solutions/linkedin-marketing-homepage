// lib/email.js
import PaymentConfirmationEmail from '@/components/emails/PaymentConfirmationEmail';
import { Resend } from 'resend';

const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

export async function sendConfirmationEmail(userData) {
    try {
        const { name, email, orderId } = userData;

        const data = await resend.emails.send({
            from: 'LinkedInRenowebMasterclass gourab.renoweb.ceo@gmail.com',
            to: ["samareshmail679@gmail.com"],
            subject: 'Payment Confirmation - Your Registration is Complete!',
            react: PaymentConfirmationEmail({
                name,
                email,
                orderId: orderId || 'N/A',
                amount: 99,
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