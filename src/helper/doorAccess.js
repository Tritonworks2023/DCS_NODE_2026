const axios = require("axios");
const QRCode = require("qrcode");
const User = require("../model/user_management.model");

const APIAUTHKEY =
  "mW4Gf7Kxx9DBVPcpKqwE8b6UDmN-zaklCfAqS6yguCvIQGdZRSANbwcrcheydgzUYA5JDiULP2o_ayus34N7FQ552b1bec27b1531c8fbce08760379ec1";

/* 🔹 Get Nuveq User */
async function getUser(id) {
  const response = await axios.get(
    `https://api-v2.nuveq.cloud/api/users/${id}`,
    {
      headers: {
        accept: "application/json",
        "X-API-KEY": APIAUTHKEY,
      },
    }
  );
  return response.data;
}

/* 🔹 Create Nuveq User + Convert QR + Update Mongo */

const generateCardNumber = () => {
  return Number(String(Date.now()).slice(-8));
};

const createUser = async (payload) => {
  try {
    /* 1️⃣ Access Group */
    const accessRes = await axios.get(
      `https://api-v2.nuveq.cloud/api/access-groups`,
      { headers: { "X-API-KEY": APIAUTHKEY } }
    );

    const fullAccess = accessRes.data.data.find(
      (g) => g.description === "Full Access"
    );
    if (!fullAccess) throw new Error("Full Access group not found");

    /* 2️⃣ Site */
    const siteRes = await axios.get(
      `https://api-v2.nuveq.cloud/api/sites`,
      { headers: { "X-API-KEY": APIAUTHKEY } }
    );

    const site = siteRes.data.data[0]; // Main Site
    if (!site) throw new Error("Site not found");

    const cardNumber = generateCardNumber();


    /* 3️⃣ Create Nuveq User */
    const nuveqRes = await axios.post(
      `https://api-v2.nuveq.cloud/api/users`,
      {
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        staffNumber: payload.staffNumber,
        gender: payload.gender,
        birthDate: payload.birthDate,
        accessGroupId: fullAccess.id,
        liftGroupId: 2372,
        shiftId: 714,
        departmentId: 2228,
        postId: 2150,
        cardNumber: cardNumber,
        cardPinNumber: 1,
        cardExpires: payload.cardExpires,
        cardEnabled: true,
        bluetoothEnabled: true,
        sites: [site.id],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": APIAUTHKEY,
        },
      }
    );

    const nuveqUser = nuveqRes.data?.data;
   

    const qrPayload = `CARD:${cardNumber}`;

    const qrBase64 = await QRCode.toDataURL(qrPayload);

    /* 5️⃣ Update MongoDB */
    await User.updateOne(
      { resident_name: payload.name }, 
      {
        $set: {
          door_qr_code: qrBase64, 
        },
      }
    );

    return {
      success: true,
      nuveqUserId: nuveqUser.id,
      siteId: site.id,
      door_qr_code: qrBase64,
    };
  } catch (error) {
    console.error("Create User Error:", error.response?.data || error.message);
    throw error;
  }
};

module.exports = { getUser, createUser };
