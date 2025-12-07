const { sendEmail } = require("./utils/emailService");

sendEmail(
  "saimadeshi76@gmail.com",
  "Test Email from EventHub",
  "<h3>This is a test email ✅</h3><p>If you see this, your SMTP setup works!</p>"
).then(() => console.log("📨 Test complete."));
