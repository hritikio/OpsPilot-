import { NextResponse } from "next/server";
import * as fs from "node:fs";
import path from "node:path";

const logFile = path.join(process.cwd(), "logs", "app.log");


const sendAlert=async (entry:object)=>{
  const url = process.env.OPSPILOT_WEBHOOK_URL;
  const Secret = process.env.OPSPILOT_WEBHOOK_SECRET;

  if(!url || !Secret)
    return ;

  try{
    await fetch(url,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "x-webhook-secret":Secret
      },
      body: JSON.stringify(entry),
    })

  }catch(err){
    console.error("Could not send alert:", err); 
  }

}

export function logError(message: string, error: unknown) {
  const entry = {
    time: new Date().toISOString(),
    level: "entry",
    message,
    error: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
  };
 

  fs.mkdirSync(path.dirname(logFile), { recursive: true });
  fs.appendFileSync(logFile, JSON.stringify(entry) + "\n");
  console.log("entry is", entry);
  void sendAlert(entry);
}
