const Registration = require("../models/Registration");
const Event = require("../models/Event");
const { sendEmail } = require("../utils/emailService"); // ✅ use shared mailer

// ==================== REGISTER USER FOR EVENT ====================
exports.createRegistration = async (req, res) => {
  try {
    const { event_id } = req.body;
    const user_id = req.user?.id; // from JWT
    const user_email = req.user?.email;
    const user_name = req.user?.name || "Participant";

    if (!user_id) return res.status(401).json({ message: "Unauthorized user" });

    // 1️⃣ Get event info
    const event = await Event.findById(event_id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // 2️⃣ Check registration window
    const now = new Date();
    if (new Date(event.reg_start_date) > now)
      return res.status(400).json({ message: "Registration has not started yet." });
    if (new Date(event.reg_end_date) < now)
      return res.status(400).json({ message: "Registration period has ended." });

    // 3️⃣ Check if already registered
    const existing = await Registration.findByEventUser(event_id, user_id);
    if (existing) return res.status(400).json({ message: "Already registered" });

    // 4️⃣ Create registration
    const registration = await Registration.create({ user_id, event_id });

    // 5️⃣ Send email to participant
    const htmlContent = `
      <h2>Hello ${user_name},</h2>
      <p>🎉 You have successfully registered for <strong>${event.title}</strong>.</p>
      <p><b>Date:</b> ${new Date(event.event_date).toDateString()}</p>
      <p><b>Location:</b> ${event.location}</p>
      <p>We look forward to seeing you!</p>
      <br>
      <p>Best Regards,<br><b>EventHub Team</b></p>
    `;

    const emailSent = await sendEmail(
      user_email,
      `Registration Confirmation for ${event.title}`,
      htmlContent
    );

    if (emailSent) console.log(`📧 Email sent successfully to ${user_email}`);
    else console.warn(`⚠️ Failed to send email to ${user_email}`);

    // 6️⃣ Send admin notification (optional)
    await sendEmail(
      process.env.SMTP_USER,
      `New Registration - ${event.title}`,
      `<p>${user_name} (${user_email}) registered for <b>${event.title}</b>.</p>`
    );

    res.status(201).json({
      message: "Registration successful! Confirmation email sent.",
      registration,
    });
  } catch (err) {
    console.error("❌ Registration Error:", err);
    res.status(500).json({ message: "Server error during registration." });
  }
};

// ==================== USER REGISTRATIONS ====================
exports.getMyRegistrations = async (req, res) => {
  try {
    const user_id = req.user?.id;
    if (!user_id) return res.status(401).json({ message: "Unauthorized" });

    const regs = await Registration.findByUser(user_id);
    res.json(regs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ==================== ADMIN REGISTRATIONS ====================
exports.getAllRegistrations = async (req, res) => {
  try {
    const regs = await Registration.findAll();
    res.json(regs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};





