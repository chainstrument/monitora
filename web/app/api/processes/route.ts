import { type NextRequest, NextResponse } from "next/server";
import { getLatestMetric, getProcessesByMetricId } from "@/lib/queries";

export async function GET(request: NextRequest) {
  const metricIdParam = request.nextUrl.searchParams.get("metricId");

  const metricId = metricIdParam
    ? Number(metricIdParam)
    : (await getLatestMetric())?.id;

  if (!metricId) {
    return NextResponse.json({ processes: [] });
  }

  const processes = await getProcessesByMetricId(metricId);
  return NextResponse.json({ processes });
}
