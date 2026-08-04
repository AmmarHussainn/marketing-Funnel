import { NextRequest, NextResponse } from "next/server";
import { getAssessment, markViewed } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const payload = await getAssessment(params.id);

  if (!payload) {
    return NextResponse.json({ error: "Assessment not found." }, { status: 404 });
  }

  markViewed(params.id).catch(() => {});

  return NextResponse.json(payload);
}
