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
        // var cashfree = new Cashfree(Cashfree.SANDBOX, "TEST1057585168888bd277e9b119214115857501", "cfsk_ma_test_fac3a960754e52ed73e9454643943771_590c0ada");

        const orderAmount = parseFloat(process.env.ORDER_AMOUNT || "99.0");
        // Configure order request
        const request = {
            "order_amount": orderAmount,
            "order_currency": "INR",
            "order_id": order_id,
            customer_details: {
                "customer_id": `cust_${new Date().getTime()}_${name.replace(/\s+/g, "_")}`,
                "customer_name": name,
                "customer_phone": phone,
                "customer_email": email,
            },
            "order_meta": {
                "return_url": `https://www.linkedinrenowebmasterclass.com//payment-success`,  // Redirect URL after payment
            },
        };

        // Create an order with Cashfree
        const response = await Cashfree.PGCreateOrder("2022-09-01", request);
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
        console.error("Full error response:", error?.response?.data || error);
        return NextResponse.json(
            {
                success: false,
            },
            { status: 500 }
        );
    }
}