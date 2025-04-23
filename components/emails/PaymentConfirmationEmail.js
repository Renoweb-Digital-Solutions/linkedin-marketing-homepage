// components/emails/PaymentConfirmationEmail.jsx
import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';

export const PaymentConfirmationEmail = ({
    name,
    email,
    orderId,
    amount,
    date,
    whatsappLink,
    pdfLink,
}) => {
    return (
        <Html>
            <Head />
            <Preview>Thank you for your payment! Your registration is complete.</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Img
                        src={`https://yourwebsite.com/logo.png`}
                        width="150"
                        height="50"
                        alt="Your Logo"
                        style={logo}
                    />

                    <Heading style={heading}>Payment Successful!</Heading>

                    <Text style={paragraph}>
                        Hello {name},
                    </Text>

                    <Text style={paragraph}>
                        Thank you for completing your registration. Your payment has been successfully processed.
                    </Text>

                    <Section style={receiptBox}>
                        <Heading as="h2" style={receiptHeading}>Receipt Details</Heading>
                        <Text style={receiptItem}>
                            <strong>Order ID:</strong> {orderId}
                        </Text>
                        <Text style={receiptItem}>
                            <strong>Amount:</strong> ₹{amount}.00
                        </Text>
                        <Text style={receiptItem}>
                            <strong>Date:</strong> {date}
                        </Text>
                        <Text style={receiptItem}>
                            <strong>Email:</strong> {email}
                        </Text>
                    </Section>

                    <Text style={paragraph}>
                        You now have access to:
                    </Text>

                    <Button
                        pX={20}
                        pY={12}
                        style={whatsappButton}
                        href={whatsappLink}
                    >
                        Join WhatsApp Community
                    </Button>

                    <Button
                        pX={20}
                        pY={12}
                        style={pdfButton}
                        href={pdfLink}
                    >
                        Download Free Resources
                    </Button>

                    <Hr style={hr} />

                    <Text style={footer}>
                        If you have any questions, feel free to reply to this email.
                    </Text>

                    <Text style={footer}>
                        © {new Date().getFullYear()} Your Company. All rights reserved.
                    </Text>
                </Container>
            </Body>
        </Html>
    );
};

// Styles
const main = {
    backgroundColor: '#f6f9fc',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
};

const container = {
    backgroundColor: '#ffffff',
    margin: '0 auto',
    padding: '20px',
    maxWidth: '600px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
};

const logo = {
    margin: '0 auto',
    marginBottom: '20px',
    display: 'block',
};

const heading = {
    fontSize: '24px',
    fontWeight: '700',
    textAlign: 'center',
    margin: '30px 0',
    color: '#14B8A6', // Teal color
};

const paragraph = {
    fontSize: '16px',
    lineHeight: '26px',
    color: '#333333',
};

const receiptBox = {
    backgroundColor: '#F9FAFB',
    borderRadius: '8px',
    padding: '15px',
    margin: '20px 0',
    border: '1px solid #E5E7EB',
};

const receiptHeading = {
    fontSize: '18px',
    fontWeight: '600',
    margin: '0 0 12px 0',
    color: '#111827',
};

const receiptItem = {
    fontSize: '14px',
    lineHeight: '22px',
    margin: '8px 0',
    color: '#4B5563',
};

const whatsappButton = {
    backgroundColor: '#25D366',
    borderRadius: '4px',
    color: '#fff',
    fontWeight: '600',
    textDecoration: 'none',
    textAlign: 'center',
    display: 'block',
    marginVertical: '12px',
};

const pdfButton = {
    backgroundColor: '#3B82F6',
    borderRadius: '4px',
    color: '#fff',
    fontWeight: '600',
    textDecoration: 'none',
    textAlign: 'center',
    display: 'block',
    marginVertical: '12px',
};

const hr = {
    borderColor: '#E5E7EB',
    margin: '20px 0',
};

const footer = {
    fontSize: '14px',
    color: '#6B7280',
    textAlign: 'center',
    margin: '8px 0',
};

export default PaymentConfirmationEmail;