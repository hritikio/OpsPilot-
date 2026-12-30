import { NextResponse } from "next/server";
import { logError } from "@/lib/logger";

function slowDatabaseQuery() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          total: 250,
        },
      ]);
    }, 6000);
  });
}

export async function GET() {
  try {
    const timeout = new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error("Database query timed out after 3000ms"));
      }, 3000);
    });

    const orders=await Promise.race([slowDatabaseQuery(),timeout]);

    return NextResponse.json({
        orders
    })
  } catch (error) {
     logError("Orders failed", error);
     return NextResponse.json({ error: "Orders failed" }, { status: 500 });

  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
  } catch (e) {}
}
