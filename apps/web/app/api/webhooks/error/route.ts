
import { NextResponse } from "next/server";

type ErrorAlert = {
  service: string;
  message: string;
  error: string;
  stack?: string;
  time: string;
};



export async  function   POST(request:Request){
    const secret= request.headers.get("x-webhook-secret");
    if(secret!=process.env.WEBHOOK_SECRET){
        return NextResponse.json({
            error:"Unauthorized"
        },{status:401});
    }

    const alert:ErrorAlert=await request.json();

    if(!alert.service || !alert.error){
        return NextResponse.json({
            error:"invalid response"
        },{
            status:400
        });
    }

    console.log("Alert received:", alert.service, "-", alert.error);

     return NextResponse.json({ received: true }, { status: 201 });
}