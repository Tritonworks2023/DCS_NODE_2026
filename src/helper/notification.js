const admin = require("firebase-admin");
const path = require("path");
const fs = require("fs");

// ===============================
// 1. Load Dynamic Service Account
// ===============================
function loadServiceAccount(accountName) {
  const filePath = path.join(__dirname, "..", `${accountName}.json`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`❌ Service account file not found: ${filePath}`);
  }

  return require(filePath);
}

// ======================================================
// 2. Initialize Firebase for the chosen service account
//    (One-time initialization per account)
// ======================================================
const firebaseApps = {}; // cache for multiple service accounts

function initFirebase(serviceAccountName) {
  if (firebaseApps[serviceAccountName]) {
    return firebaseApps[serviceAccountName]; // already initialized
  }

  const serviceAccount = loadServiceAccount(serviceAccountName);

  const app = admin.initializeApp(
    {
      credential: admin.credential.cert(serviceAccount),
    },
    serviceAccountName, // give unique app name
  );

  firebaseApps[serviceAccountName] = app;
  console.log(`🔥 Firebase initialized with: ${serviceAccountName}`);

  return app;
}

// ===========================
// 3. Send Push Notification
// ===========================
async function sendMessage(payload, serviceAccountName) {
  const app = initFirebase(serviceAccountName);

  const message = {
    token: payload.fb_token,
    notification: {
      title: payload.title,
      body: payload.body,
    },
    data: payload.data || {},
    apns: {
      payload: {
        aps: {
          sound: payload.sound || "default",
          badge: payload.badge ?? 1,
        },
      },
    },
  };

  try {
    const response = await app.messaging().send(message);
    console.log("✅ Message Sent:", response);
  } catch (err) {
    console.error("❌ Error Sending Message:", err);
  }
}

module.exports = { sendMessage };
