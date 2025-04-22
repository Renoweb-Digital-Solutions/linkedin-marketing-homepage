// app/utils/emailService.js
import nodemailer from 'nodemailer';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import EmailTemplate from '@/components/EmailTemplate';

// Configure email transporter
// This example uses nodemailer with a service like SendGrid, Mailgun, etc.
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

export const sendSuccessEmail = async (userData) => {
    try {
        // Generate email content using React template
        const emailContent = renderToStaticMarkup(
            <EmailTemplate
                name={userData.name}
                orderId={userData.orderId}
                amount={userData.amount}
                date={userData.date}
                transactionId={userData.transactionId}
            />
        );

        // Send email
        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: userData.email,
            subject: 'Registration Successful - Your Receipt',
            html: emailContent,
            attachments: [
                // Include PDF resources as attachment
                {
                    filename: 'resources.pdf',
                    path: './public/resources/resources.pdf',
                    contentType: 'application/pdf',
                },
            ],
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ', info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email: ', error);
        throw error;
    }
};