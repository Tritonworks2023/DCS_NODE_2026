const admin = require("firebase-admin");
const serviceAccount = require("../src/helper/hive-security-firebase-adminsdk-1vu7i-dbd53996d4.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = { admin };
