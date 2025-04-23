// // pages/api/send-confirmation.js
// import { NextResponse } from 'next/server';
// import { sendConfirmationEmail } from "@/utils/emailService";
// import PaymentConfirmationEmail from '@/components/emails/PaymentConfirmationEmail';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);
// export async function POST() {
//     try {
//         const { data, error } = await resend.emails.send({
//             from: 'LinkedInRenowebMasterclass gourab.renoweb.ceo@gmail.com',
//             to: ["samareshmail679@gmail.com"],
//             subject: 'Payment Confirmation - Your Registration is Complete!',
//             html: PaymentConfirmationEmail({
//                 name,
//                 email,
//                 orderId: orderId || 'N/A',
//                 amount: 99,
//                 date: new Date().toLocaleDateString(),
//                 whatsappLink: 'https://chat.whatsapp.com/your-link',
//                 pdfLink: 'https://yourwebsite.com/downloads/guide.pdf'
//             }), // Send the inline email template
//         });

//         if (error) {
//             console.error('Error sending email:', error.message);
//             return Response.json({ error }, { status: 500 });
//         }

//         return Response.json(data);
//     } catch (error) {
//         return Response.json({ error }, { status: 500 });
//     }
// }


import PaymentConfirmationEmail from '@/components/emails/PaymentConfirmationEmail';
import { Resend } from 'resend';

const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, email, orderId } = body;
        console.log(name, email, orderId);
        const { data, error } = await resend.emails.send({
            from: 'Acme <onboarding@resend.dev>',
            to: 'gourab.renoweb.ceo@gmail.com',
            subject: 'Payment Confirmation - Your Registration is Complete!',
            react: PaymentConfirmationEmail({
                name,
                email,
                orderId: orderId || 'N/A',
                amount: 99,
                date: new Date().toLocaleDateString(),
                whatsappLink: 'https://chat.whatsapp.com/your-link',
                pdfLink: 'https://yourwebsite.com/downloads/guide.pdf'
            }), // Send the inline email template
        });

        if (error) {
            console.error('Error sending email:', error.message);
            return Response.json({ error }, { status: 500 });
        }

        return Response.json(data);
    } catch (error) {
        console.error('Error sending email:', error.message);
        return Response.json({ error }, { status: 500 });
    }
}