import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/models/Contact";
import { isNonEmptyString, validateEmail } from "@/lib/api/validate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = isNonEmptyString(body.name) ? body.name.trim() : null;
    const email = validateEmail(body.email);
    const message = isNonEmptyString(body.message) ? body.message.trim() : null;
    const phone = isNonEmptyString(body.phone) ? body.phone.trim() : "";
    const subject = isNonEmptyString(body.subject)
      ? body.subject.trim()
      : isNonEmptyString(body.projectType)
        ? body.projectType.trim()
        : "General Inquiry";
    const companyName = isNonEmptyString(body.company) ? body.company.trim() : "";
    const preferredContact = isNonEmptyString(body.preferredContact)
      ? body.preferredContact.trim()
      : "email";
    const whatsappNumber = isNonEmptyString(body.whatsappNumber) ? body.whatsappNumber.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 });
    }

    await connectDB();
    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
      company: companyName,
      projectType: subject,
      status: "new",
      preferredContact: ["email", "whatsapp", "telegram", "instagram", "google-meet"].includes(preferredContact)
        ? preferredContact
        : "email",
      whatsappNumber,
      dialingCode: whatsappNumber ? `+${whatsappNumber.replace(/[^\d]/g, "").slice(0, 1)}` : "",
      whatsappAvailable: Boolean(whatsappNumber),
      // The only event recorded at submission time — a real form submission.
      communicationEvents: [
        {
          type: "contact_form_submitted",
          at: new Date(),
          by: name,
          note: preferredContact === "whatsapp" ? "Customer requested WhatsApp communication" : "",
          simulated: false,
        },
      ],
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for your inquiry. We will respond within 24 hours.",
      id: contact._id.toString(),
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Unable to submit message. Please try again." }, { status: 500 });
  }
}
