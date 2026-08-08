import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, location, purpose } = body;

    // Server-side validation
    if (!name || !phone || !email || !location || !purpose) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl) {
      // Development fallback/mock mode
      console.warn("GOOGLE_SCRIPT_URL is not set. Running in Mock/Demo mode.");
      console.log("Mock Form Submission Received:", { name, phone, email, location, purpose });
      
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      return NextResponse.json({
        status: "mock_success",
        message: "Demo request simulated successfully. Please configure GOOGLE_SCRIPT_URL in your environment."
      });
    }

    // Call Google Apps Script Web App
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, phone, email, location, purpose }),
      redirect: "follow",
    });

    if (!response.ok) {
      throw new Error(`Google Apps Script responded with status ${response.status}`);
    }

    const textResult = await response.text();
    let data: any;
    try {
      data = JSON.parse(textResult);
    } catch (e) {
      data = { status: "success", raw: textResult };
    }

    if (data && data.status === "error") {
      throw new Error(data.message || "Google Apps Script returned an error");
    }

    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error submitting demo request:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process demo request" },
      { status: 500 }
    );
  }
}
