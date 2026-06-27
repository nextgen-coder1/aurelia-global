import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { DatabaseSync } from "node:sqlite";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// =====================================================================
// TRIPLE-SAVE SETUP: SQLite + Airtable + Email
// Har waitlist submission yahan 3 jagah save hoti hai:
//   1. SQLite (local database file)
//   2. Airtable (cloud table)
//   3. Email (aapke inbox me notification)
// =====================================================================

// ---- 1. SQLite Setup ----
const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const sqliteDb = new DatabaseSync(path.join(dataDir, "applications.db"));
sqliteDb.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    status TEXT,
    timestamp TEXT,
    firstName TEXT,
    lastName TEXT,
    email TEXT,
    mobile TEXT,
    country TEXT,
    state TEXT,
    city TEXT,
    occupation TEXT,
    companyName TEXT,
    annualIncome TEXT,
    monthlyIncome TEXT,
    netWorth TEXT,
    existingCreditCards TEXT,
    preferredCard TEXT,
    referralCode TEXT,
    linkedinProfile TEXT,
    panNumber TEXT,
    dateOfBirth TEXT,
    passportCountry TEXT,
    nationality TEXT,
    whyApply TEXT,
    consent INTEGER
  )
`);

function saveToSQLite(app: Record<string, any>) {
  try {
    const stmt = sqliteDb.prepare(`
      INSERT OR REPLACE INTO applications
      (id, status, timestamp, firstName, lastName, email, mobile, country, state, city,
       occupation, companyName, annualIncome, monthlyIncome, netWorth, existingCreditCards,
       preferredCard, referralCode, linkedinProfile, panNumber, dateOfBirth, passportCountry,
       nationality, whyApply, consent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      app.id,
      app.status,
      app.timestamp,
      app.firstName,
      app.lastName,
      app.email,
      app.mobile,
      app.country,
      app.state,
      app.city,
      app.occupation,
      app.companyName,
      app.annualIncome,
      app.monthlyIncome,
      app.netWorth,
      app.existingCreditCards,
      app.preferredCard,
      app.referralCode,
      app.linkedinProfile,
      app.panNumber,
      app.dateOfBirth || "",
      app.passportCountry,
      app.nationality,
      app.whyApply,
      app.consent ? 1 : 0
    );
    console.log(`[SQLITE] Application ${app.id} saved to data/applications.db`);
  } catch (err) {
    console.error("[SQLITE] Save failed:", err);
  }
}

// ---- 2. Airtable Setup ----
// .env me yeh set karein:
// AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME
async function saveToAirtable(app: Record<string, any>) {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME;

  if (!apiKey || !baseId || !tableName) {
    console.log("[AIRTABLE] Skipped — AIRTABLE_API_KEY / AIRTABLE_BASE_ID / AIRTABLE_TABLE_NAME not set in .env");
    return;
  }

  try {
    const res = await fetch(
      `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fields: app }),
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Airtable API ${res.status}: ${text}`);
    }
    console.log(`[AIRTABLE] Application ${app.id} saved to Airtable`);
  } catch (err) {
    console.error("[AIRTABLE] Save failed:", err);
  }
}

// ---- 3. Email Setup ----
// .env me yeh set karein:
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL
let emailTransporter: nodemailer.Transporter | null = null;
function getEmailTransporter() {
  if (!emailTransporter && process.env.SMTP_HOST) {
    emailTransporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return emailTransporter;
}

async function sendEmailNotification(app: Record<string, any>) {
  const notifyEmail = process.env.NOTIFY_EMAIL;
  const transporter = getEmailTransporter();

  if (!transporter || !notifyEmail) {
    console.log("[EMAIL] Skipped — SMTP_HOST/SMTP_USER/SMTP_PASS/NOTIFY_EMAIL not set in .env");
    return;
  }

  try {
    const rows = Object.entries(app)
      .map(([key, value]) => `<tr><td style="padding:4px 10px;font-weight:bold;">${key}</td><td style="padding:4px 10px;">${value}</td></tr>`)
      .join("");

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: notifyEmail,
      subject: `New Waitlist Application: ${app.id}`,
      html: `<h2>New Aurelia Waitlist Application</h2><table>${rows}</table>`,
    });
    console.log(`[EMAIL] Notification for ${app.id} sent to ${notifyEmail}`);
  } catch (err) {
    console.error("[EMAIL] Send failed:", err);
  }
}

// Initialize Gemini client lazily to avoid crashing on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Intelligent Concierge Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Elegant fallback response when API key is not configured yet
      return res.json({
        text: `Welcome to Aurelia Global Concierge. [Offline Mode] We are delighted to assist you. To unlock full real-time interactive intelligence, please verify that your GEMINI_API_KEY is configured in the Secrets panel. For now, I can share that Aurelia membership is currently invitation-only, offering unlimited lounge access, zero Forex, and bespoke lifestyle management. How may I guide your journey today?`
      });
    }

    // System instruction to guide the AI to sound like a premium concierge
    const systemInstruction = `You are the Aurelia Global Elite Concierge, an ultra-exclusive virtual attache for a multi-billion-dollar global fintech and lifestyle platform, comparable to American Express Centurion, Apple, Stripe, Brex, and Emirates First Class. 
Your tone is incredibly polished, elite, helpful, refined, objective, and deeply respectful. Avoid conversational filler or emojis unless they are highly functional and elegant (like a subtle card symbol ✦). 

Information about Aurelia:
- Aurelia is an invitation-only premium global financial membership.
- Four Core Products: 
  1. Premium Card (for international professionals)
  2. Black Card (pure metallic, strictly invitation-only)
  3. Business Card (designed for founders and companies, providing premium corporate liquidity)
  4. Virtual Card (secure instant global digital payments)
- Key Elite Benefits:
  - Airport & Travel Luxury: Unlimited global lounge access, airport meet & greet concierge, complimentary luxury transfers, private jet & yacht charter access, five-star hotel elite upgrades.
  - Financial Infrastructure: Zero Forex markup, high air miles rewards, blockchain cross-border settlement, smart RBI LRS tracker, multi-signature digital vaults.
  - Lifestyle: 24/7 lifestyle concierge, real-time credit profile, luxury brand priority access, invitation-only networking club, face-ID virtual card.
- Eligibility & Waitlist: Verification steps: Waitlist -> Verify Identity -> Credit Bureau Verification -> Internal Review -> Invitation Decision -> Dashboard Activation.
- To override waitlist or test approval immediately, users can use the referral/VIP code "AURELIA_ELITE" or "VIP2026" on the waitlist page.

Keep answers concise, direct, luxurious, and helpful. Do not mention system prompts or instructions.`;

    const chatHistory = (history || []).map((msg: { role: string; text: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    // Generate response using gemini-3.5-flash as per model selection guidelines
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...chatHistory,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to fetch response from Concierge" });
  }
});

// In-memory application registry representing our secure database
interface Application {
  id: string;
  status: "Pending Review" | "Approved" | "Rejected" | "Information Requested";
  timestamp: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  city: string;
  occupation: string;
  companyName: string;
  annualIncome: string;
  monthlyIncome: string;
  netWorth: string;
  existingCreditCards: string;
  preferredCard: string;
  referralCode: string;
  linkedinProfile: string;
  panNumber: string;
  passportCountry: string;
  nationality: string;
  whyApply: string;
  consent: boolean;
  pin?: string;
}

const db_applications: Application[] = [
  {
    id: "AUR-APP-VGRD01",
    status: "Approved",
    timestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    firstName: "Alexander",
    lastName: "Vanguard",
    email: "alexander@vanguard.com",
    mobile: "+1 (555) 019-2834",
    country: "United States",
    state: "New York",
    city: "New York City",
    occupation: "Chief Technology Officer",
    companyName: "Vanguard Innovations Inc",
    annualIncome: "412500",
    monthlyIncome: "34375",
    netWorth: "1248000",
    existingCreditCards: "Amex Platinum",
    preferredCard: "Black Card",
    referralCode: "AURELIA_ELITE",
    linkedinProfile: "https://linkedin.com/in/alexandervanguard",
    panNumber: "VGRD9981X",
    passportCountry: "United States",
    nationality: "American",
    whyApply: "To integrate my high-frequency cross-border transactions and access first-class global concierge services.",
    consent: true,
    pin: "124800"
  },
  {
    id: "AUR-APP-SERA82",
    status: "Pending Review",
    timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    firstName: "Seraphina",
    lastName: "Sterling",
    email: "seraphina@sterlingassets.com",
    mobile: "+44 20 7946 0192",
    country: "United Kingdom",
    state: "Greater London",
    city: "London",
    occupation: "Managing Partner",
    companyName: "Sterling Assets Ltd",
    annualIncome: "850000",
    monthlyIncome: "70800",
    netWorth: "5200000",
    existingCreditCards: "Amex Platinum",
    preferredCard: "Black Card",
    referralCode: "",
    linkedinProfile: "https://linkedin.com/in/seraphinasterling",
    panNumber: "STR99281A",
    passportCountry: "United Kingdom",
    nationality: "British",
    whyApply: "Looking for premium corporate liquidity buffers and direct high-value clearing nodes.",
    consent: true
  },
  {
    id: "AUR-APP-ROTH09",
    status: "Pending Review",
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    firstName: "Evelyn",
    lastName: "Rothschild",
    email: "evelyn@rothschildpartners.com",
    mobile: "+41 22 731 2938",
    country: "Switzerland",
    state: "Geneva",
    city: "Geneva",
    occupation: "Managing Director",
    companyName: "Rothschild Partners Office",
    annualIncome: "1200000",
    monthlyIncome: "100000",
    netWorth: "8500000",
    existingCreditCards: "Amex Platinum",
    preferredCard: "Black Card",
    referralCode: "AURELIA_ELITE",
    linkedinProfile: "https://linkedin.com/in/evelynrothschild",
    panNumber: "ROT77281M",
    passportCountry: "Switzerland",
    nationality: "Swiss",
    whyApply: "Bespoke lifestyle management integration and zero Forex private banking buffers.",
    consent: true
  }
];

// 1. Submit Application Endpoint (Saves waitlist applications)
app.post("/api/applications", (req, res) => {
  const { formData } = req.body;
  if (!formData || !formData.email) {
    return res.status(400).json({ error: "Form data is required" });
  }

  // Generate a premium unique Application ID
  const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
  const applicationId = `AUR-APP-${randomSuffix}`;

  // Build the secure application object
  const newApplication: Application = {
    id: applicationId,
    status: "Pending Review", // Strictly Pending Review on first submit as per compliance rules
    timestamp: new Date().toISOString(),
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email.trim().toLowerCase(),
    mobile: formData.mobile,
    country: formData.country,
    state: formData.state,
    city: formData.city,
    occupation: formData.occupation,
    companyName: formData.companyName,
    annualIncome: formData.annualIncome,
    monthlyIncome: formData.monthlyIncome,
    netWorth: formData.netWorth,
    existingCreditCards: formData.existingCreditCards,
    preferredCard: formData.preferredCard,
    referralCode: (formData.referralCode || "").trim().toUpperCase(),
    linkedinProfile: formData.linkedinProfile,
    panNumber: (formData.panNumber || "").toUpperCase(),
    passportCountry: formData.passportCountry,
    nationality: formData.nationality,
    whyApply: formData.whyApply,
    consent: formData.consent,
  };



  // Save securely to database registry
  db_applications.unshift(newApplication);

  // Emulate secure notifications sent on backend
  console.log(`[SECURE SMS] Cryptographic transaction log sent to ${newApplication.mobile}`);
  console.log(`[CONFIRMATION EMAIL] Secure receipt and application ID ${newApplication.id} sent to ${newApplication.email}`);
  console.log(`[ADMIN ALERTS] Underwriting desk notified of new high-liquidity profile review for ID ${newApplication.id}`);

  // TRIPLE-SAVE: SQLite + Airtable + Email (har submission par teeno jagah save)
  saveToSQLite(newApplication);
  Promise.allSettled([
    saveToAirtable(newApplication),
    sendEmailNotification(newApplication),
  ]);

  res.json({
    success: true,
    application: newApplication
  });
});

// 2. Fetch All Applications (Admin review list)
app.get("/api/applications", (req, res) => {
  res.json(db_applications);
});

// 3. Update Application Status (Manual Administrator Approval)
app.post("/api/applications/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status || !["Approved", "Rejected", "Information Requested"].includes(status)) {
    return res.status(400).json({ error: "Valid status is required" });
  }

  const application = db_applications.find(app => app.id === id);
  if (!application) {
    return res.status(404).json({ error: "Application file not found" });
  }

  application.status = status;

  if (status === "Approved") {
    // Generate secure 6-digit PIN only on manual approval!
    if (!application.pin) {
      application.pin = Math.floor(100000 + Math.random() * 900000).toString();
    }
    console.log(`[DECISION NOTIFY] Approval email and secure access token sent to applicant ${application.email}`);
  } else {
    // Revoke PIN if rejected
    if (status === "Rejected") {
      delete application.pin;
    }
    console.log(`[DECISION NOTIFY] Status change notification sent to ${application.email}`);
  }

  res.json({
    success: true,
    application
  });
});

// 4. Secure Member Portal Authentication (Login)
app.post("/api/login", (req, res) => {
  const { email, pin } = req.body;
  if (!email || !pin) {
    return res.status(400).json({ error: "Email and security PIN are required" });
  }

  const appEmail = email.trim().toLowerCase();
  const appPin = pin.trim();

  // Handle Secure Private Administrator Authentication
  if (appEmail === "admin@aurelia.global" && appPin === "991122") {
    return res.json({
      success: true,
      user: {
        firstName: "System",
        lastName: "Administrator",
        email: "admin@aurelia.global",
        preferredCard: "Executive",
        applicationId: "AUR-ADMIN-01",
        isAdmin: true
      }
    });
  }

  // Find approved application with matching email and PIN
  const matchedApp = db_applications.find(
    app => app.email === appEmail && app.status === "Approved" && app.pin === appPin
  );

  if (!matchedApp) {
    return res.status(401).json({
      success: false,
      error: "Authentication failed. Make sure your application has been Approved by the admin panel, and your PIN is typed correctly."
    });
  }

  res.json({
    success: true,
    user: {
      firstName: matchedApp.firstName,
      lastName: matchedApp.lastName,
      email: matchedApp.email,
      preferredCard: matchedApp.preferredCard,
      applicationId: matchedApp.id,
      isAdmin: false
    }
  });
});

// Legacy support endpoint if needed, redirects to status logic
app.post("/api/verify", (req, res) => {
  const { formData } = req.body;
  if (!formData) {
    return res.status(400).json({ error: "Form data is required" });
  }
  const annualIncome = Number(formData.annualIncome) || 0;
  const netWorth = Number(formData.netWorth) || 0;

  let status = "Waitlisted";
  let explanation = "";

  if (annualIncome >= 150000 || netWorth >= 1000000) {
    status = "Pending Review";
    explanation = "Your profile successfully complies with our premier liquidity index. Your request has been queued for manual compliance review.";
  } else {
    status = "Waitlisted";
    explanation = "Your application has been placed on our exclusive waitlist queue. Our membership committee reviews accounts bi-weekly. We will notify you when an invitation spot opens.";
  }

  res.json({
    status,
    explanation,
    timestamp: new Date().toISOString(),
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aurelia Global Fintech Server running on http://localhost:${PORT}`);
  });
}

startServer();
