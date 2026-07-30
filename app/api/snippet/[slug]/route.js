import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { ratelimit } from "@/utils/ratelimit";
import { getSnippetBySlug } from "@/utils/snippet-service";

export const runtime = "nodejs";

export async function GET(req, { params }) {
  try {
    const ip = (await headers()).get("x-forwarded-for") || "unknown";
    const { success: limitSuccess, reset } = await ratelimit.limit(`get_${ip}`);

    if (!limitSuccess) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please slow down.", reset },
        { status: 429 }
      );
    }

    const { slug } = await params;
    const result = await getSnippetBySlug(slug);

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: result.status || 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    console.error("Get Snippet API Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
