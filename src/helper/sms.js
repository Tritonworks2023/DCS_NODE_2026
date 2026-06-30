const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require("twilio")(accountSid, authToken);

const sendSMS = async (body, to) => {
  try {
    client.messages
      .create({
        body: body,
        from: "+17085643028",
        to: to,
      })
      .then((message) => console.log(message.sid))
      .catch((error) => console.error(error));
  } catch (error) {
    console.log(error);
  }
};

module.exports = { sendSMS };
