const imaps = require("imap-simple");
const { simpleParser } = require("mailparser");
const EmailModel = require("../model/email_tickets.model");
const TicketModel = require("../model/tickets.model");
const EmployeeDesignationModel = require("../model/employeeDesignation");
const { htmlToText } = require("html-to-text");
const { sendTicketCreatedMail } = require("./ticketMail.js");
const {
  sendTicketStatusUpdatedMail,
} = require("./sendTicketStatusUpdatedMail.js");

const config = {
  imap: {
    user: "concerns@armaneeterrace.com",
    password: "qrob ihkt wifj ecrn",
    host: "imap.gmail.com",
    port: 993,
    tls: true,
    authTimeout: 3000,
    tlsOptions: { rejectUnauthorized: false },
    authTimeout: 30000, // Wait up to 30s
    connTimeout: 30000, // Optional extra timeout
    keepalive: {
      interval: 10000,
      idleInterval: 300000,
      forceNoop: true,
    },
  },
};

function formatImapDate(date) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${date.getDate()}-${months[date.getMonth()]}-${date.getFullYear()}`;
}

// 🧠 Generate clean ticket number from messageId
function generateTicketNo(messageId) {
  if (!messageId) return "TKT-" + Date.now(); // fallback

  // remove <, >, @, and non-alphanumeric chars
  const cleaned = messageId.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

  // shorten for readability
  const shortCode = cleaned.substring(0, 8); // first 8 chars

  return `TKT-${shortCode}`;
}

function extractCleanText(rawText) {
  if (!rawText) return "";

  try {
    let text = rawText;

    // Decode quoted-printable content (common in Apple Mail, Gmail, etc.)
    text = text
      .replace(/=\r?\n/g, "") // join soft line breaks
      .replace(/=([0-9A-F]{2})/gi, (_, hex) =>
        String.fromCharCode(parseInt(hex, 16))
      );

    // Remove MIME and header junk (but keep message body)
    text = text
      .replace(/--Apple-Mail-[^\n]*\n/g, "")
      .replace(/^Content-[^\n]*\n?/gim, "")
      .replace(/^MIME-Version:[^\n]*\n?/gim, "")
      .replace(/^X-[^\n]*\n?/gim, "")
      .replace(/^Return-Path:[^\n]*\n?/gim, "");

    // Remove binary data and encoded attachments
    text = text
      .replace(/\/9j\/[0-9A-Za-z+/=]+/g, "")
      .replace(/=[A-Za-z0-9+/]{10,}={0,2}/g, "")
      .replace(/filename=.*\.(jpg|jpeg|png|gif)/gi, "")
      .replace(/name=.*\.(jpg|jpeg|png|gif)/gi, "")
      .replace(/x-apple-part-url=.*\n?/gi, "");

    // Remove HTML if any
    text = text
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<\/?[^>]+(>|$)/g, "");

    // remove base64 like strings
    text = text.replace(/[A-Za-z0-9+/]{20,}(?:\r?\n[A-Za-z0-9+/]{20,})+/g, "");

    // Remove quoted old replies (e.g. "On Thu, John wrote:")
    text = text.split(/On .* wrote:|From: .* Sent:/i)[0];

    // Normalize spacing
    text = text
      .replace(/\r?\n\s*\r?\n\s*/g, "\n\n")
      .replace(/[ \t]{2,}/g, " ")
      .trim();

    // Stop if it’s empty or system-generated
    if (!text || text.length < 3) return "";

    // Finally, keep only human-like sentences (ignore metadata leftovers)
    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter(
        (l) =>
          l &&
          !/^[-_]*$/.test(l) &&
          !/^Content-|^MIME-|^------|^--Apple-Mail|^filename=|^name=|^x-apple-part-url/i.test(
            l
          )
      );

    const clean = lines.join("\n").trim();

    return clean;
  } catch (e) {
    console.error("extractCleanText error:", e);
    return "";
  }
}

async function readEmail() {
  try {
    console.log("⏳ Connecting to Gmail...");
    const connection = await imaps.connect(config);
    await connection.openBox("INBOX");
    console.log("✅ Connected and INBOX opened");

    const lastCheckTime = new Date();
    const formattedDate = formatImapDate(lastCheckTime);
    console.log("📅 Searching emails since:", formattedDate);

    const fetchOptions = { bodies: ["HEADER", "TEXT"], markSeen: false };
    const searchCriteria = [["SINCE", formattedDate]];

    const messages = await connection.search(searchCriteria, fetchOptions);
    console.log(`📩 Found ${messages.length} new email(s)`);

    for (const msg of messages.reverse()) {
      const header = msg.parts.find((p) => p.which === "HEADER")?.body || {};
      const body = msg.parts.find((p) => p.which === "TEXT")?.body || "";
      const parsed = await simpleParser(body);

      console.log("──────────────────────────────");
      const subject = parsed.subject || header.subject?.[0] || "(No Subject)";
      const fromEmail =
        parsed.from?.value?.[0]?.address ||
        header.from?.[0]?.match(/<([^>]+)>/)?.[1] ||
        header.from?.[0] ||
        "";

      const rawFrom = header.from[0] || "";

      const match = rawFrom.match(/^"?([^"<]+)"?\s*</);

      const name = match ? match[1].trim() : null;

      console.log("👤 Name:", name || "(No Name)");

      console.log("📜 Subject:", subject);
      console.log("📧 From:", fromEmail);
      console.log("🕒 Date:", parsed.date || header.date?.[0]);
      console.log("🧩 Has text:", !!parsed.text);
      console.log("🧩 Has html:", !!parsed.html);

      // 🚫 Skip internal or auto emails
      if (fromEmail.toLowerCase() === "concerns@armaneeterrace.com") {
        console.log(`⏩ Skipped internal email from: ${fromEmail}`);
        continue;
      }

      // 🚫 Skip replies
      const isReply =
        header["in-reply-to"]?.length > 0 || header["references"]?.length > 0;
      if (isReply) {
        console.log(`⏩ Skipped reply email: ${subject}`);
        continue;
      }

      // 🚫 Skip OTP or automated/system emails
      const systemPatterns = [
        /otp/i,
        /one[-\s]?time[-\s]?password/i,
        /verification code/i,
        /do[-\s]?not[-\s]?reply/i,
        /auto[-\s]?generated/i,
        /noreply/i,
        /no[-\s]?reply/i,
        /mailer-daemon/i,
        /support@/i,
        /alert/i,
        /security/i,
        /transaction/i,
        /purchase/i,
        /receipt/i,
        /order/i,
        /login/i,
        /account/i,
      ];
      if (systemPatterns.some((p) => p.test(subject) || p.test(fromEmail))) {
        console.log(`⏩ Skipped system/OTP email: ${subject}`);
        continue;
      }

      // 🧩 Extract the content
      let emailContent = parsed.text || "";
      if (!emailContent && parsed.html) {
        emailContent = htmlToText(parsed.html, {
          wordwrap: false,
          preserveNewlines: true,
        });
      }
      if (!emailContent && parsed.textAsHtml) {
        emailContent = htmlToText(parsed.textAsHtml, {
          wordwrap: false,
          preserveNewlines: true,
        });
      }

      const cleanText = extractCleanText(emailContent);
      if (!cleanText || cleanText.length < 5) {
        console.log(`⏩ Skipped empty/invalid content for: ${subject}`);
        continue;
      }

      const messageId = header["message-id"]?.[0] || parsed.messageId || null;
      if (!messageId) continue;

      // ✅ Skip duplicate messages
      const existing = await EmailModel.findOne({ message_id: messageId });
      if (existing) continue;

      // 📩 Save raw email
      await EmailModel.create({
        message_id: messageId,
        subject,
        from: fromEmail,
        to: header.to?.[0] || parsed.to?.text,
        cc: parsed.cc?.text || "",
        date: header.date?.[0] || parsed.date || new Date(),
        body_text: cleanText,
        body_html: parsed.html || "",
        is_seen: false,
        folder: "INBOX",
      });

      // 🎟️ Auto-create ticket
      const getDesignationId = await EmployeeDesignationModel.findOne({
        designation: "FRONTDESK EXECUTIVE",
      });

      const existingTicket = await TicketModel.findOne({
        inbox_message_id: messageId,
      });

      await TicketModel.updateOne(
        { inbox_message_id: messageId },
        {
          ticket_no: generateTicketNo(messageId),
          community_id: "68cd9480f3a0c6b017d0c898",
          raised_for: "community",
          ticket_heading: subject,
          ticket_description: cleanText,
          raised_by_email: fromEmail,
          username_by_email: name,
          priority: "medium",
          assigned_user_designation: getDesignationId._id,
          assigned_user_type: getDesignationId.user_type,
          email_generated: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        { upsert: true }
      );

      const updatedTicket = await TicketModel.findOne({
        inbox_message_id: messageId,
      });

      // 📧 NEW TICKET MAIL
      if (!existingTicket) {
        await sendTicketCreatedMail({
          to: updatedTicket.raised_by_email,
          ticket: updatedTicket,
          communityName: "Armanee Terrace Condo",
        });
      }

      console.log(`✅ Created ticket from email: ${subject}`);
    }

    connection.end();
    console.log("✅ Inbox check complete");
  } catch (err) {
    console.error("❌ Error in readEmail:", err);
  }
}

module.exports = { readEmail };
