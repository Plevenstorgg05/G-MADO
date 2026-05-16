import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendBookingConfirmation(booking: {
  fullName: string;
  email: string;
  phone: string;
  pickupAddress: string;
  destinationAddress: string;
  itemCategory: string;
  itemDescription: string;
  numberOfItems: number;
  preferredDate: string;
  id: string;
}) {
  const clientMail = {
    from: process.env.SMTP_FROM,
    to: booking.email,
    subject: "Booking Confirmed — G-MADO Transport",
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); padding: 48px 40px; text-align: center;">
          <h1 style="font-size: 28px; font-weight: 700; margin: 0; letter-spacing: -0.5px;">G-MADO Transport</h1>
          <p style="color: #FF6500; margin: 8px 0 0; font-size: 14px; letter-spacing: 2px; text-transform: uppercase;">Premium UK ⇄ Bulgaria Transport</p>
        </div>
        <div style="padding: 40px;">
          <h2 style="color: #FF6500; font-size: 20px; margin: 0 0 24px;">Booking Received</h2>
          <p style="color: #e0e0e0; line-height: 1.6; margin: 0 0 24px;">Dear ${booking.fullName},</p>
          <p style="color: #b0b0b0; line-height: 1.6; margin: 0 0 32px;">Thank you for choosing G-MADO Transport. We have received your booking request and our team will contact you within 24 hours to confirm the details and provide a final quote.</p>

          <div style="background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 12px; padding: 24px; margin: 0 0 32px;">
            <h3 style="color: #FF6500; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px;">Booking Summary</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="color: #666; padding: 8px 0; font-size: 14px;">Reference</td><td style="color: #fff; font-size: 14px; font-weight: 600;">#${booking.id.slice(-8).toUpperCase()}</td></tr>
              <tr><td style="color: #666; padding: 8px 0; font-size: 14px;">Collection</td><td style="color: #fff; font-size: 14px;">${booking.pickupAddress}</td></tr>
              <tr><td style="color: #666; padding: 8px 0; font-size: 14px;">Delivery</td><td style="color: #fff; font-size: 14px;">${booking.destinationAddress}</td></tr>
              <tr><td style="color: #666; padding: 8px 0; font-size: 14px;">Items</td><td style="color: #fff; font-size: 14px;">${booking.numberOfItems} × ${booking.itemDescription}</td></tr>
              <tr><td style="color: #666; padding: 8px 0; font-size: 14px;">Preferred Date</td><td style="color: #fff; font-size: 14px;">${booking.preferredDate}</td></tr>
            </table>
          </div>

          <p style="color: #b0b0b0; font-size: 14px; line-height: 1.6;">Questions? Contact us at <a href="mailto:info@gmado-transport.com" style="color: #FF6500;">info@gmado-transport.com</a> or call us directly.</p>
        </div>
        <div style="background: #111; padding: 24px 40px; text-align: center;">
          <p style="color: #444; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} G-MADO Transport Ltd. Registered in England & Wales.</p>
        </div>
      </div>
    `,
  };

  const adminMail = {
    from: process.env.SMTP_FROM,
    to: process.env.CONTACT_EMAIL,
    subject: `New Booking: ${booking.fullName} — ${booking.itemCategory}`,
    html: `
      <h2>New Booking Request</h2>
      <p><strong>Name:</strong> ${booking.fullName}</p>
      <p><strong>Email:</strong> ${booking.email}</p>
      <p><strong>Phone:</strong> ${booking.phone}</p>
      <p><strong>Pickup:</strong> ${booking.pickupAddress}</p>
      <p><strong>Destination:</strong> ${booking.destinationAddress}</p>
      <p><strong>Category:</strong> ${booking.itemCategory}</p>
      <p><strong>Items:</strong> ${booking.numberOfItems} × ${booking.itemDescription}</p>
      <p><strong>Date:</strong> ${booking.preferredDate}</p>
      <p><strong>ID:</strong> ${booking.id}</p>
    `,
  };

  await Promise.allSettled([
    transporter.sendMail(clientMail),
    transporter.sendMail(adminMail),
  ]);
}

export async function sendContactConfirmation(contact: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.CONTACT_EMAIL,
    subject: `Contact: ${contact.subject} — from ${contact.name}`,
    html: `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${contact.name}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Subject:</strong> ${contact.subject}</p>
      <p><strong>Message:</strong></p>
      <p>${contact.message}</p>
    `,
  });
}
