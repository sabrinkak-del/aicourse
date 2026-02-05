import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "כל השדות (שם, אימייל והודעה) הם חובה" },
        { status: 400 }
      )
    }

    const data = await resend.emails.send({
      from: "AI Master <onboarding@resend.dev>",
      to: ["sabrinka.k@gmail.com"],
      replyTo: email,
      subject: `פנייה חדשה מהאתר - ${name}`,
      html: `
        <div style="direction: rtl; font-family: sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #00d2ff;">קיבלת פנייה חדשה מאתר AI Master</h2>
          <p><strong>שם השולח:</strong> ${name}</p>
          <p><strong>אימייל לחזרה:</strong> ${email}</p>
          <hr>
          <p><strong>הודעה:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    })

    if (data.error) {
      console.error("Resend API Error:", data.error)
      return NextResponse.json({ success: false, error: data.error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Unexpected server error:", error)
    return NextResponse.json(
      { success: false, error: "שגיאה פנימית בשרת" },
      { status: 500 }
    )
  }
}
