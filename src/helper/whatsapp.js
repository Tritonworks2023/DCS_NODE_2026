// Download the helper library from https://www.twilio.com/docs/node/install
const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";

// Find your Account SID and Auth Token at twilio.com/console
// and set the environment variables. See http://twil.io/secure
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

const createWhatsappMessage = async (visitor) => {
  try {
    const fileNameOnly = visitor.url.split("/").pop().split(".")[0];
    const contentVariables = JSON.stringify({
      1: visitor.visitor_name,
      2: visitor.user_name,
      3: visitor.flat,
      4: visitor.time,
      5: fileNameOnly,
    });
    console.log("contentVariables", visitor);
    const message = await client.messages.create({
      from: "whatsapp:+15558466577", // your approved number
      to: `whatsapp:${visitor.countryCode}${visitor.phoneNo}`, // recipient number
      contentSid: "HX0718a3ad7b12e98c440078abe9cf7d68", // your approved content SID
      contentVariables,
      // body: `Hello ${visitor.visitor_name}, Your Visit to ${visitor.user_name} is approved. Your QR code is attached.`,
      // mediaUrl: [visitor.url], // ✅ QR image URL
    });
    console.log("✅ Message SID:", message.sid);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};

// sms using twilio

const sendSms = async (phone, message) => {
  client.verify.v2
    .services("VAe9f1816a1e9113c4a90606c43dc82710")
    .verifications.create({ to: "+60163309447", channel: "sms" })
    .then((verification) => console.log(verification.sid));
};
// SEND EXIT MESSAGE ON WHATSAPP

const exitWhatsappMessage = async (visitor, userData) => {
  try {
    const contentVariables = JSON.stringify({
      1: visitor.visitor_name,
      2: userData.resident_name,
      3: userData.additional_info.property_no,
      4: visitor.visitor_exit_time,
    });
    console.log("contentVariables", visitor);
    const message = await client.messages.create({
      from: "whatsapp:+15558466577", // your approved number
      to: `whatsapp:${visitor.country_code}${visitor.visitor_phone_no}`, // recipient number
      contentSid: "HX3d9ee5f4d31db37ca9ec2390086528c0", // your approved content SID
      contentVariables,
      // body: `Hello ${visitor.visitor_name}, Your Visit to ${visitor.user_name} is approved. Your QR code is attached.`,
      // mediaUrl: [visitor.url], // ✅ QR image URL
    });
    console.log("✅ Message SID:", message.sid);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};

// SEND OTP MESSAGE ON WHATSAPP
const otpWhatsappMessage = async (phone, code, otp, userInfo) => {
  try {
    const contentVariables = JSON.stringify({
      1: userInfo.resident_name,
      2: `*${otp}*`,
      3: "5",
    });
    console.log("contentVariables", contentVariables);
    const message = await client.messages.create({
      from: "whatsapp:+15558466577", // your approved number
      to: `whatsapp:${userInfo.country_code}${userInfo.resident_contact_no}`, // recipient number
      contentSid: "HX1a2180be9c323f140899f5cf5421441e", // your approved content SID
      contentVariables,
      // body: `Hello ${visitor.visitor_name}, Your Visit to ${visitor.user_name} is approved. Your QR code is attached.`,
      // mediaUrl: [visitor.url], // ✅ QR image URL
    });
    console.log("✅ Message SID:", message.sid);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};

// SEND WELCOME MESSAGE ON WHATSAPP
const welcomeWhatsappMessage = async (userInfo) => {
  try {
    const contentVariables = JSON.stringify({
      1: userInfo.resident_name,
    });
    console.log("contentVariables", contentVariables);
    const message = await client.messages.create({
      from: "whatsapp:+15558466577", // your approved number
      to: `whatsapp:${userInfo.country_code}${userInfo.resident_contact_no}`, // recipient number
      contentSid: "HX1a2180be9c323f140899f5cf5421441e", // your approved content SID
      contentVariables,
      // body: `Hello ${visitor.visitor_name}, Your Visit to ${visitor.user_name} is approved. Your QR code is attached.`,
      // mediaUrl: [visitor.url], // ✅ QR image URL
    });
    console.log("✅ Message SID:", message.sid);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};
module.exports = {
  createWhatsappMessage,
  exitWhatsappMessage,
  otpWhatsappMessage,
  welcomeWhatsappMessage,
};
