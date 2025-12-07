


const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify Gmail connection immediately at startup
transporter.verify(function (error, success) {
  if (error) {
    console.error("❌ Email connection failed:", error.message);
  } else {
    console.log("✅ Email server ready to send messages");
  }
});

async function sendEmail(to, subject, html) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    console.log("✅ Email sent successfully!");
    console.log("📤 To:", to);
    console.log("📧 Subject:", subject);
    console.log("🔢 Message ID:", info.messageId);
    console.log("🔍 SMTP Response:", info.response);

    return true;
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    console.error("📩 Recipient:", to);
    return false;
  }
}

module.exports = { sendEmail };
