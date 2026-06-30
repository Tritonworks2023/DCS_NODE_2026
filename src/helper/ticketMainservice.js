const nodemailer = require("nodemailer");

const smtpMailId = process.env.SMTP_MAIL_ID;
const smtpMailPass = process.env.SMTP_PASSWORD;

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   host: "smtp.gmail.com",
//   secure: false,
//   port: 587,
//   auth: {
//     user: smtpMailId,
//     pass: smtpMailPass,
//   },
//   tls: {
//     rejectUnauthorized: false,
//   },
// });

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "concerns@armaneeterrace.com", // your Gmail
    pass: "qrob ihkt wifj ecrn", // app password or real password
  },
  tls: {
    rejectUnauthorized: false,
  },
});

const sendMailNotification = async ({
  to,
  subject,
  text = "",
  html,
  attachments = [],
}) => {
  console.log("subject>>>>>>>>>>>>>>>", subject);
  console.log("toAddress>>>>>>>>>>>>>>>>", to);
  transporter.sendMail(
    {
      from: "concerns@armaneeterrace.com",
      // from: smtpMailId,
      to,
      subject,
      text,
      html,
      attachments,
    },
    (error, info) => {
      if (error) console.log(error);
      else console.log(info.response, "mail sent");
    }
  );
};

module.exports = { sendMailNotification };
