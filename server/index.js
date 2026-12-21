import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? "/tmp" : path.join(__dirname, "data");
const STORE_PATH = IS_VERCEL
  ? path.join("/tmp", "vaidehi-portfolio-store.json")
  : path.join(DATA_DIR, "store.json");
const DIST_DIR = path.join(__dirname, "..", "dist");

const DEFAULT_STORE = {
  kudos: 24,
  messages: [],
};

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2));
  }
}

function readStore() {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      kudos: typeof parsed.kudos === "number" ? parsed.kudos : DEFAULT_STORE.kudos,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

function writeStore(data) {
  ensureStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
}

function createTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
  if (!user || !pass || pass === "your_16_char_gmail_app_password") {
    return null;
  }

  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

async function sendContactEmails(entry) {
  const transporter = createTransporter();
  if (!transporter) {
    return { sent: false, reason: "SMTP credentials not configured in .env" };
  }

  const fromAddress = process.env.SMTP_USER;
  const ownerEmail = process.env.NOTIFY_EMAIL || fromAddress;

  // 1. Confirmation email to the user who submitted the form
  const userMail = transporter.sendMail({
    from: `"Vaidehi Gour" <${fromAddress}>`,
    to: entry.email,
    subject: `Thanks for reaching out, ${entry.name}!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border-radius: 16px; background: #fffaf8; border: 1px solid #e6edf5; color: #24344d;">
        <h2 style="margin-top: 0; color: #24344d;">Hi ${entry.name},</h2>
        <p style="line-height: 1.6; color: #526982;">
          Thank you for contacting me through my portfolio! I've received your message regarding
          <strong>${entry.topic}</strong> and will get back to you soon.
        </p>
        <div style="margin: 18px 0; padding: 14px 16px; border-radius: 12px; background: #ffffff; border: 1px solid #e6edf5;">
          <p style="margin: 0 0 6px; font-size: 12px; color: #71839a;">Your message:</p>
          <p style="margin: 0; color: #24344d; white-space: pre-line;">${entry.message}</p>
        </div>
        <p style="margin-bottom: 0; font-size: 14px; color: #526982;">
          Warm regards,<br />
          <strong>Vaidehi Gour</strong><br />
          Frontend &amp; Full-Stack Developer<br />
          <a href="https://spendwise-student.vercel.app" style="color: #548bd1;">Portfolio / SpendWise-Student</a>
        </p>
      </div>
    `,
  });

  // 2. Notification email to Vaidehi
  const ownerMail = transporter.sendMail({
    from: `"Portfolio Contact" <${fromAddress}>`,
    to: ownerEmail,
    replyTo: entry.email,
    subject: `[Portfolio] ${entry.topic} — from ${entry.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 20px; border-radius: 12px; border: 1px solid #e6edf5;">
        <h3 style="margin-top: 0; color: #24344d;">New Portfolio Message</h3>
        <p><strong>Name:</strong> ${entry.name}</p>
        <p><strong>Email:</strong> ${entry.email}</p>
        <p><strong>Topic:</strong> ${entry.topic}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-line; background: #f8fbff; padding: 12px; border-radius: 8px;">${entry.message}</p>
      </div>
    `,
  });

  await Promise.all([userMail, ownerMail]);
  return { sent: true };
}

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "vaidehi-portfolio-api",
    emailConfigured: Boolean(createTransporter()),
    timestamp: new Date().toISOString(),
  });
});

// Get persisted kudos count
app.get("/api/kudos", (_req, res) => {
  const store = readStore();
  res.json({ kudos: store.kudos });
});

// Increment kudos count
app.post("/api/kudos", (_req, res) => {
  const store = readStore();
  store.kudos += 1;
  writeStore(store);
  res.status(200).json({ kudos: store.kudos });
});

// Submit contact message + send confirmation email
app.post("/api/contact", async (req, res) => {
  const { name, email, topic, message } = req.body || {};

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({ error: "Please enter your name (at least 2 characters)." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  if (!message || typeof message !== "string" || message.trim().length < 8) {
    return res.status(400).json({ error: "Please write a message (at least 8 characters)." });
  }

  const store = readStore();
  const entry = {
    id: `msg_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    topic: typeof topic === "string" && topic.trim() ? topic.trim() : "General Inquiry",
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  store.messages.unshift(entry);
  writeStore(store);

  let emailResult = { sent: false };
  try {
    emailResult = await sendContactEmails(entry);
  } catch (err) {
    console.error("Email send failed:", err.message);
    emailResult = { sent: false, error: err.message };
  }

  return res.status(201).json({
    ok: true,
    emailSent: emailResult.sent,
    message: emailResult.sent
      ? `Thanks ${entry.name}! A confirmation email has been sent to ${entry.email}.`
      : "Message saved! (Add your Gmail App Password in Portfolio/.env to enable live email delivery.)",
    entry: {
      id: entry.id,
      createdAt: entry.createdAt,
    },
  });
});

// List recent messages (count + sanitized summary)
app.get("/api/messages", (_req, res) => {
  const store = readStore();
  res.json({
    total: store.messages.length,
    recent: store.messages.slice(0, 10).map(({ id, name, topic, createdAt }) => ({
      id,
      name,
      topic,
      createdAt,
    })),
  });
});

// Serve built Vite frontend if available (local production)
if (!IS_VERCEL && fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get("/{*splat}", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });
}

if (!IS_VERCEL) {
  app.listen(PORT, () => {
    console.log(`Portfolio backend running on http://localhost:${PORT}`);
  });
}

export default app;
