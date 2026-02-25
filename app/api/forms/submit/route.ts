import { NextRequest, NextResponse } from "next/server";
import { submitGravityForm } from "@/lib/wordpress/queries/forms";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formId, values } = body;

    if (!formId || !values) {
      return NextResponse.json(
        { success: false, message: "Missing formId or values" },
        { status: 400 }
      );
    }

    const result = await submitGravityForm(formId, values);

    if (result.is_valid) {
      return NextResponse.json({
        success: true,
        message: result.confirmation_message || "Form submitted successfully",
      });
    }

    return NextResponse.json(
      { success: false, message: "Validation failed" },
      { status: 422 }
    );
  } catch (error) {
    console.error("Form submission error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
