import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_123');

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    // Check if API key is present
    if (!process.env.RESEND_API_KEY) {
        console.warn("Missing RESEND_API_KEY. Simulating success.");
        return NextResponse.json({ success: true, message: "Email simulation successful (No API Key)" });
    }

    const data = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['your-email@example.com'], // Replace with your email
      subject: `New Message from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
