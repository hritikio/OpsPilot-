import * as fs from "node:fs";
import path from "node:path";

const logFile=path.join(process.cwd(),"logs","app.log");


export function logError(message:string,error:unknown){
    const entry = {
      time: new Date().toISOString(),
      level: "error",
      message,
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    };
    // @ts-ignore 
    console.log(error?.stack);

    fs.mkdirSync(path.dirname(logFile),{recursive:true});
    fs.appendFileSync(logFile,JSON.stringify(entry)+"\n");
    console.log(entry);
}


console.log(path.dirname(logFile));
console.log(logFile);

