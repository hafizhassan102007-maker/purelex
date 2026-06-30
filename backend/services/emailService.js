import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, '');

  if (!host || !user || !pass) {
    return null;
  }

  const transportConfig = {
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user,
      pass
    }
  };

  if (host.includes('gmail')) {
    transportConfig.service = 'gmail';
  }

  return nodemailer.createTransport(transportConfig);
};

const transporter = createTransporter();

export const sendOrderConfirmationEmail = async ({ customerName, customerEmail, orderId, totalAmount, items }) => {
  if (!transporter) {
    console.warn('Email service is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS to enable order emails.');
    return { success: false, message: 'Email service not configured' };
  }

  const itemsSummary = items
    .map((item) => `<li><strong>${item.title}</strong> × ${item.quantity} — $${item.price}</li>`)
    .join('');

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: customerEmail,
    subject: 'Your PureLux order is confirmed',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B5E3C;">Thank you for your order, ${customerName}!</h2>
        <p>Your order has been confirmed and is now being prepared.</p>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Total Amount:</strong> $${totalAmount}</p>
        <h3>Items ordered:</h3>
        <ul>${itemsSummary}</ul>
        <p>We will contact you shortly with updates.</p>
        <p>Best regards,<br/>PureLux Team</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Order confirmation email sent' };
  } catch (error) {
    console.error('Failed to send order confirmation email:', error.message);
    if (error.code === 'EAUTH') {
      return { success: false, message: 'SMTP authentication failed. Check your Gmail app password and username.' };
    }
    if (error.code === 'ECONNECTION') {
      return { success: false, message: 'SMTP connection failed. Check host, port, and network access.' };
    }
    return { success: false, message: error.message };
  }
};
