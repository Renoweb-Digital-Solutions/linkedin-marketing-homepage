// import { Cashfree } from "cashfree-pg";
import { Cashfree } from "cashfree-pg";
import { NextResponse } from "next/server";

export async function POST(req,) {
    const { name, email, phone, order_id } = await req.json();
    try {

        // Set Cashfree credentials from environment variables
        Cashfree.XClientId = process.env.NEXT_PUBLIC_CASHFREE_APP_ID;
        Cashfree.XClientSecret = process.env.NEXT_PUBLIC_CASHFREE_SECRET_KEY;
        Cashfree.XEnvironment = Cashfree.Environment.SANDBOX;

        // Configure order request
        const request = {
            order_amount: 10.0,
            order_currency: "INR",
            order_id,
            customer_details: {
                customer_name: name,
                customer_phone: phone,
                customer_email: email,
            },
            order_meta: {
                return_url: "http://localhost:3000/",  // Redirect URL after payment
            },
        };
        const today = new Date().toISOString().split('T')[0];

        // Create an order with Cashfree
        const response = await Cashfree.PGCreateOrder(today, request);
        if (response.status == 200) {
            return NextResponse.json({
                success: true,
                message: "Order created successfully!",
                data: response.data,
            });
        } else {
            return NextResponse.json(
                {
                    success: false,
                    message: "No response data received from Cashfree.",
                },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error("Error in order creation:", error.message);
        return NextResponse.json(
            {
                success: false,
                message: error?.response?.data?.message || "Error processing the request.",
            },
            { status: 500 }
        );
    }
}