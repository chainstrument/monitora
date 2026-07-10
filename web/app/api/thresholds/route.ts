import { NextResponse } from "next/server";
import { getThresholds } from "@/lib/queries";

export async function GET() {
  const thresholds = await getThresholds();
  return NextResponse.json({ thresholds });
}
