import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message:
        "Backend assessment endpoint disabled. Submissions are processed directly frontend-to-webhook.",
    },
    { status: 200 }
  );
}
