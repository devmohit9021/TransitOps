import nodemailer from 'nodemailer';
import { env } from '../../config/env';
import { logger } from '../../config/logger';

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_SECURE,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const sendEmail = async (to: string, subject: string, html: string): Promise<void> => {
  try {
    await transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject,
      html,
    });
    logger.info(`Email sent to ${to}: ${subject}`);
  } catch (err) {
    logger.error(`Failed to send email to ${to}:`, err);
  }
};

export const licenseExpiryTemplate = (driverName: string, licenseNo: string, expiryDate: Date, daysLeft: number): string => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; }
    .card { background: white; border-radius: 8px; padding: 30px; max-width: 600px; margin: 0 auto; }
    .header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
    .badge { display: inline-block; padding: 6px 16px; border-radius: 20px; font-weight: bold; font-size: 14px; }
    .danger { background: #fee2e2; color: #dc2626; }
    .warning { background: #fef3c7; color: #d97706; }
    .footer { text-align: center; color: #888; font-size: 12px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h2>🚨 Driver License Expiry Alert</h2>
      <p>TransitOps — Fleet Management System</p>
    </div>
    <div style="padding: 20px;">
      <p>This is an automated alert from the TransitOps system.</p>
      <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
        <tr style="background:#f9fafb;"><td style="padding:10px; border:1px solid #e5e7eb; font-weight:bold;">Driver Name</td><td style="padding:10px; border:1px solid #e5e7eb;">${driverName}</td></tr>
        <tr><td style="padding:10px; border:1px solid #e5e7eb; font-weight:bold;">License Number</td><td style="padding:10px; border:1px solid #e5e7eb;">${licenseNo}</td></tr>
        <tr style="background:#f9fafb;"><td style="padding:10px; border:1px solid #e5e7eb; font-weight:bold;">Expiry Date</td><td style="padding:10px; border:1px solid #e5e7eb;">${expiryDate.toDateString()}</td></tr>
        <tr><td style="padding:10px; border:1px solid #e5e7eb; font-weight:bold;">Status</td>
          <td style="padding:10px; border:1px solid #e5e7eb;">
            <span class="badge ${daysLeft <= 0 ? 'danger' : 'warning'}">
              ${daysLeft <= 0 ? 'EXPIRED' : `Expires in ${daysLeft} day(s)`}
            </span>
          </td>
        </tr>
      </table>
      <p><strong>Action Required:</strong> Please ensure that ${driverName}'s driving license is renewed immediately to avoid dispatch disruptions.</p>
      <p style="color:#dc2626;"><em>Note: Drivers with expired licenses cannot be assigned to trips per TransitOps business rules.</em></p>
    </div>
    <div class="footer">
      <p>TransitOps — Smart Transport Operations Platform</p>
      <p>This is an automated notification. Do not reply to this email.</p>
    </div>
  </div>
</body>
</html>
`;
