import { NextRequest, NextResponse } from "next/server";
import { generateProposal } from "@/lib/openai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      clientName,
      clientCompany,
      projectType,
      description,
      goals,
      budget,
      timeline,
      deliverables,
    } = body;

    if (!clientName || !description) {
      return NextResponse.json(
        { error: "clientName and description are required" },
        { status: 400 }
      );
    }

    const generated = await generateProposal({
      clientName,
      clientCompany,
      projectType,
      description,
      goals,
      budget,
      timeline,
      deliverables,
    });

    return NextResponse.json(generated);
  } catch (err: unknown) {
    console.error("[demo/generate]", err);
    return NextResponse.json(
      { error: "Failed to generate proposal" },
      { status: 500 }
    );
  }
}
