// const otpModel = require("../model/otpModel");

// const sendOtp = async (phone) => {
//   try {
//     const randomNumber = Math.floor(1000 + Math.random() * 9000).toString();
//     await otpModel.create({
//       phoneNumber: phone,
//       otp: randomNumber,
//     });
//     return randomNumber;
//   } catch (err) {
//     console.log(err);
//   }
// };

// module.exports = { sendOtp };

const { SNSClient, PublishCommand } = require("@aws-sdk/client-sns");
const otpModel = require("../model/otpModel");

const snsClient = new SNSClient({
  region: "ap-southeast-1",
  credentials: {
    accessKeyId: "",
    secretAccessKey: "",
  },
});

const sendOtp = async (phone,code) => {
  console.log("phone", phone);
  try {
    // Generate 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    console.log("otp", otp);

    // ✅ Always store OTP in DB
    await otpModel.create({
      phoneNumber: phone,
      country_code: code || "", // Default to +60 if not provided
      createdAt: new Date(),
      otp: otp,
    });

    // ✅ Only send OTP via SMS to allowed number
    if (
      phone === "+60163309447" ||
      phone === "+918098553306" ||
      phone === "+917868861313"
    ) {
      const message = `Your OTP is: ${otp}\n\nPlease don’t share it with anyone.`;

      const params = {
        Message: message,
        PhoneNumber: phone,
        MessageAttributes: {
          "AWS.SNS.SMS.SMSType": {
            DataType: "String",
            StringValue: "Transactional",
          },
        },
      };

      const command = new PublishCommand(params);
      const result = await snsClient.send(command);

      console.log("✅ OTP Sent to allowed number:", otp);
      console.log("📩 Message ID:", result.MessageId);
    } else {
      console.log(
        "🔒 OTP stored, but SMS not sent (number not in sandbox):",
        phone
      );
    }

    return otp;
  } catch (err) {
    console.error("❌ Error in sendOtp:", err);
    throw err;
  }
};

module.exports = { sendOtp };
