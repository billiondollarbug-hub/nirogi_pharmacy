import { Resend } from 'resend';

export async function POST(request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, purpose, message } = await request.json();

    if (!name || !email || !purpose) {
      return Response.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const salesEmail = process.env.SALES_EMAIL;
    if (!salesEmail) {
      return Response.json(
        { error: 'Contact form is not configured yet.' },
        { status: 500 }
      );
    }

    const { error } = await resend.emails.send({
      from: `Nirogi Website <${process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'}>`,
      to: [salesEmail],
      replyTo: email,
      subject: `Nirogi website enquiry: ${purpose}`,
      html: `
        <h2>New enquiry from Nirogi website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Enquiry:</strong> ${purpose}</p>
        <p><strong>Message:</strong> ${message || '(No additional message)'}</p>
      `,
    });

    // Resend returns failures (bad key, unverified sender) instead of throwing them.
    if (error) {
      console.error('Resend rejected the email:', error);
      return Response.json(
        { error: 'We could not send your enquiry. Please try again in a few minutes.' },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return Response.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
