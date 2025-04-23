// app/utils/cashfree.js

export const initPayment = async (paymentDetails) => {
    try {
        // Step 1: Create order on your backend
        const orderResponse = await fetch('/api/create-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(paymentDetails),
        });

        if (!orderResponse.ok) {
            throw new Error('Failed to create order');
        }

        const orderData = await orderResponse.json();

        // Step 2: Initialize Cashfree SDK
        // First, check if the SDK script is already loaded
        if (!window.Cashfree) {
            await loadCashfreeSDK();
        }

        // Step 3: Configure payment
        const cashfree = new window.Cashfree();

        const paymentConfig = {
            appId: orderData.appId,
            orderToken: orderData.orderToken,
            orderCurrency: "INR",
            orderAmount: paymentDetails.orderAmount,
            orderNote: "Registration Payment",
            customerName: paymentDetails.customerName,
            customerEmail: paymentDetails.customerEmail,
            customerPhone: paymentDetails.customerPhone,
            hideOrderId: false,
            stage: process.env.NEXT_PUBLIC_CASHFREE_ENV, // 'PROD' or 'TEST'
            notifyUrl: window.location.origin + '/api/payment-webhook',
            color: "#4DB6AC", // Customize as per your theme
        };

        // Step 4: Set callbacks
        const callbacks = {
            onSuccess: function (data) {
                // Redirect to success page with order ID
                window.location.href = `/booking-form/success?orderId=${paymentDetails.orderId}&txStatus=SUCCESS&txId=${data.referenceId}`;
            },
            onFailure: function (data) {
                console.log('Payment failed:', data);
                alert('Payment failed. Please try again.');
                window.location.href = `/booking-form?error=payment-failed`;
            },
            onClose: function () {
                console.log('Payment window closed');
                // User closed the payment window
            }
        };

        // Step 5: Initialize payment
        cashfree.checkout(paymentConfig, callbacks);
    } catch (error) {
        console.error('Error initializing payment:', error);
        throw error;
    }
};

// Helper function to load Cashfree SDK
const loadCashfreeSDK = () => {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://sdk.cashfree.com/js/ui/2.0.0/cashfree.sandbox.js';  // Use 'cashfree.prod.js' for production
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
};