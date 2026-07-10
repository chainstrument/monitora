import { type NextRequest, NextResponse } from "next/server";
import { getLatestMetric, getMetricsHistory } from "@/lib/queries";

export async function GET(request: NextRequest) {
  const history = request.nextUrl.searchParams.get("history");

  if (history) {
    const limit = Math.min(Number(history) || 30, 500);
    const metrics = await getMetricsHistory(limit);
    return NextResponse.json({ metrics });
  }

  const metric = await getLatestMetric();
  return NextResponse.json({ metric });
}
