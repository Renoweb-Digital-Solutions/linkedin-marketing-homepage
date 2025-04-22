// app/components/EmailTemplate.jsx
import React from 'react';

const EmailTemplate = ({ name, orderId, amount, date, transactionId }) => {
    return (
        <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px', border: '1px solid #e0e0e0', borderRadius: '5px' }}>
            <div style={{ textAlign: 'center', padding: '20px 0', borderBottom: '2px solid #f0f0f0' }}>
                <h1 style={{ color: '#4a5568', marginBottom: '5px' }}>Registration Successful!</h1>
                <p style={{ color: '#718096', fontSize: '16px' }}>Thank you for your payment</p>
            </div>

            <div style={{ padding: '20px 0' }}>
                <p style={{ fontSize: '16px', color: '#4a5568' }}>Hello {name},</p>
                <p style={{ fontSize: '16px', color: '#4a5568', lineHeight: '1.6' }}>
                    Thank you for completing your registration. Your payment has been successfully processed.
                    Here are your transaction details:
                </p>

                <div style={{ background: '#f7fafc', padding: '15px', borderRadius: '5px', margin: '20px 0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#718096', width: '40%' }}>Order ID:</td>
                                <td style={{ padding: '8px 0', fontWeight: 'bold', color: '#4a5568' }}>{orderId}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#718096' }}>Transaction ID:</td>
                                <td style={{ padding: '8px 0', fontWeight: 'bold', color: '#4a5568' }}>{transactionId}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#718096' }}>Amount Paid:</td>
                                <td style={{ padding: '8px 0', fontWeight: 'bold', color: '#4a5568' }}>₹{amount}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#718096' }}>Date:</td>
                                <td style={{ padding: '8px 0', fontWeight: 'bold', color: '#4a5568' }}>{date}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p style={{ fontSize: '16px', color: '#4a5568', lineHeight: '1.6' }}>
                    We've attached your free resources to this email. You can also download them
                    and join our WhatsApp community using the links below:
                </p>

                <div style={{ textAlign: 'center', margin: '30px 0' }}>
                    <a href="https://wa.me/?text=Join%20our%20community!"
                        style={{
                            display: 'inline-block',
                            background: '#25D366',
                            color: 'white',
                            textDecoration: 'none',
                            padding: '12px 25px',
                            borderRadius: '5px',
                            fontWeight: 'bold',
                            margin: '0 10px 10px 0'
                        }}
                    >
                        Join WhatsApp Community
                    </a>

                    <a href="https://yourwebsite.com/resources"
                        style={{
                            display: 'inline-block',
                            background: '#3B82F6',
                            color: 'white',
                            textDecoration: 'none',
                            padding: '12px 25px',
                            borderRadius: '5px',
                            fontWeight: 'bold',
                            margin: '0 0 10px 10px'
                        }}
                    >
                        Download Resources
                    </a>
                </div>
            </div>

            <div style={{ borderTop: '2px solid #f0f0f0', padding: '20px 0', textAlign: 'center' }}>
                <p style={{ color: '#718096', fontSize: '14px', margin: '5px 0' }}>
                    If you have any questions, please contact our support team.
                </p>
                <p style={{ color: '#a0aec0', fontSize: '12px', margin: '5px 0' }}>
                    © 2025 Your Company Name. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default EmailTemplate;