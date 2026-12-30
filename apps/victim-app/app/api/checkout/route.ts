import { NextResponse } from "next/server";
import { logError } from "@/lib/logger";

type Item = {
  price: number;
  qty: number;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items: Item[] = body.items;
    const coupon = body.coupon;

    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0,
    );
    // if no coupon sent then coupon.percent will throw an error 
    const discount = coupon.percent ? (subtotal * coupon.percent) / 100 : 0;

    return NextResponse.json({
      total: subtotal - discount,
    });
  } catch (err) {
    logError("checkout failed", err);
    return NextResponse.json(
      {    
        error: "checkout faailed",
      },
      { status: 500 },
    );
  }
}
