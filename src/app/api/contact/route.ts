import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { config } from 'dotenv';

config(); // make sure dotenv is loaded if you're using `.env`

export const dynamic = 'force-dynamic'; // To allow formData streaming in App Router

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const formData = await req.formData();
    const formType = formData.get('formType') as string;

    let subject = '';
    let html = '';
    const attachments: { filename: string; content: Buffer }[] = [];

    switch (formType) {
      case 'home':
        subject = 'New Home Page Contact';
        html = `
          <h3>New Home Page Inquiry</h3>
          <p><strong>Name:</strong> ${formData.get('name')}</p>
          <p><strong>Email:</strong> ${formData.get('email')}</p>
          <p><strong>Contact:</strong> ${formData.get('contact')}</p>
          <p><strong>Message:</strong><br/>${formData.get('message')}</p>
        `;
        break;

      case 'quote':
        subject = `New Query Regarding ${formData.get('product')}`;
        html = `
          <h3>New Query Submission</h3>
          <p><strong>Name:</strong> ${formData.get('name')}</p>
          <p><strong>Phone:</strong> ${formData.get('phone')}</p>
          <p><strong>Email:</strong> ${formData.get('email')}</p>
          <p><strong>Company:</strong> ${formData.get('company')}</p>
          <p><strong>Product:</strong> ${formData.get('product')}</p>
          <p><strong>Quantity:</strong> ${formData.get('quantity')}</p>
          <p><strong>Message:</strong><br/>${formData.get('message')}</p>
        `;

        if (formData.has('attachment')) {
          const attachment = formData.get('attachment') as File;
          const arrayBuffer = await attachment.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);

          attachments.push({
            filename: attachment.name,
            content: buffer,
          });
        }
        break;

      case 'contact':
        subject = `Contact Us – ${formData.get('subject')}`;
        html = `
          <h3>Contact Us Submission</h3>
          <p><strong>Name:</strong> ${formData.get('name')}</p>
          <p><strong>Email:</strong> ${formData.get('email')}</p>
          <p><strong>Phone:</strong> ${formData.get('phone')}</p>
          <p><strong>Subject:</strong> ${formData.get('subject')}</p>
          <p><strong>Message:</strong><br/>${formData.get('message')}</p>
        `;

        if (formData.has('file')) {
          const file = formData.get('file') as File;
          const arrayBuffer = await file.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);

          attachments.push({
            filename: file.name,
            content: buffer,
          });
        }
        break;

      default:
        return NextResponse.json({ error: 'Invalid form type' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Query From Website" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_USER,
      subject,
      html,
      attachments,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing form:', error);
    return NextResponse.json(
      { error: 'There was an error with the form submission.' },
      { status: 500 }
    );
  }
}
