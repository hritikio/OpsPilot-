import * as fs from "node:fs";
import path from "node:path";

const logFile = path.join(process.cwd(), "logs", "app.log");

const sendAlert = async (entry: object) => {
  const url = process.env.OPSPILOT_WEBHOOK_URL;
  const Secret = process.env.OPSPILOT_WEBHOOK_SECRET;

  if (!url || !Secret) {
    console.log("Alert skipped:webhook setting are missing");
    return;
  }

  try {
    const res=await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": Secret,
      },
      body: JSON.stringify(entry),
    });
    console.log("Alert sent, webhook replied with status:", res.status);

  } catch (err) {
    console.error("Could not send alert:", err);
  }
};

export function logError(message: string, error: unknown) {
  const entry = {
    time: new Date().toISOString(),
    level: "Error",
    message,
    error: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
    service: "victim-app",
  };

  fs.mkdirSync(path.dirname(logFile), { recursive: true });
  fs.appendFileSync(logFile, JSON.stringify(entry) + "\n");
  console.log("entry is", entry);
  void sendAlert(entry);
}
