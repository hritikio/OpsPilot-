import { logError } from "@/lib/logger";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const apikey = process.env.PAYMENT_API_KEY;

    if (!apikey) {
      throw new Error("APi key is not set ");
    }

    return NextResponse.json({
      status: "paid",
      amount: body.amount,
    });
  } catch (err) {
    logError("Payment failed", err);
    return NextResponse.json(
      {
        error: "Payment failed",
        err
      },
      { status: 500 },
    );
  }
}
