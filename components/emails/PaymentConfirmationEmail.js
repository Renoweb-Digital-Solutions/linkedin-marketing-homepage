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
// import { email_logo } from "../../public/email_logo.png";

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
                    {/* <Img
                        src={email_logo}
                        width="300"
                        height="250"
                        alt="Your Logo"
                        style={logo}
                    /> */}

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
                        style={{ ...whatsappButton, padding: '12px 20px' }}
                        href={whatsappLink}
                    >
                        Join WhatsApp Community
                    </Button>

                    <Button
                        style={zoomButton}
                        href="https://us06web.zoom.us/meeting/register/nQwCKdqASW6BSGn6MIoVPg"
                    >
                        Register for the masterclass
                    </Button>

                    <Button
                        style={{ ...pdfButton, padding: '12px 20px' }}
                        href={pdfLink}
                    >
                        Download Free Resources
                    </Button>

                    <Hr style={hr} />

                    <Text style={footer}>
                        If you have any questions, feel free to reply to this email.
                    </Text>

                    <Text style={footer}>
                        © {new Date().getFullYear()} Renoweb. All rights reserved.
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
    padding: '10px',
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
    margin: '15px 0',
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
    margin: "10px 0"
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
    margin: "10px 0"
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

const zoomButton = {
    backgroundColor: '#2D8CFF',
    borderRadius: '4px',
    color: '#fff',
    fontWeight: '600',
    textDecoration: 'none',
    textAlign: 'center',
    display: 'block',
    marginVertical: '12px',
    margin: "10px 0",
    padding: '12px 20px'
}

export default PaymentConfirmationEmail;