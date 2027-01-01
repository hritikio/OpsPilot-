import { NextResponse } from "next/server";
export async  function GET(){

    console.log("Health checkpoint is running ");
   return  NextResponse.json({
        health:"ok",
        service:"OpsPilot "
    })
}