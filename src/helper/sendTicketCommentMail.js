import moment from "moment";
import { sendMailNotification } from "./ticketMainservice.js";

const BASE_UPLOAD_URL = "https://hiveconnect.my/api";

const buildAttachmentsFromUrls = (images = []) => {
  return images.map((filePath) => ({
    filename: decodeURIComponent(filePath.split("/").pop()),
    path: `${BASE_UPLOAD_URL}${filePath}`, // PUBLIC URL
  }));
};

const emailWrapperStyle = `
  font-family: Arial, sans-serif;
  font-size: 14px;
  color: #333333;
  line-height: 1.5;
  background-color: #f9f9f9;
  padding: 20px;
`;

const cardStyle = `
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
`;

const headerStyle = `
  font-size: 16px;
  font-weight: bold;
  color: #0056b3;
  margin-bottom: 10px;
`;

const commentBlockStyle = `
  background-color: #f1f1f1;
  border-left: 4px solid #0056b3;
  padding: 10px 15px;
  margin: 10px 0;
  border-radius: 4px;
  font-style: italic;
`;

const footerStyle = `
  font-size: 12px;
  color: #888888;
  margin-top: 20px;
`;

export const sendTicketCommentCreatedMail = async ({
  to,
  ticketNo,
  comment,
  username,
  images,
  communityName,
  date,
}) => {
  const subject = `New comment added to Ticket ${ticketNo}`;

  const createdAtMY = moment(date)
    .tz("Asia/Kuala_Lumpur")
    .format("DD MMM YYYY, hh:mm A");

  const html = `
    <div style="${emailWrapperStyle}">
      <div style="${cardStyle}">
        <div style="${headerStyle}">Hello,</div>
        <p>A new comment has been added to your ticket <strong>${ticketNo}</strong>.</p>
        <p><strong>Comment by:</strong> ${username}</p>
        <div style="${commentBlockStyle}">${comment}</div>
        <p><strong>Property:</strong> ${communityName}</p>
        <p><strong>Commented At:</strong> ${createdAtMY} (MYT)</p>
      </div>
      <div style="${footerStyle}">
        Regards,<br/>
        ${communityName} Support Team
      </div>
    </div>
  `;

  await sendMailNotification({
    to,
    subject,
    text: comment,
    html,
    attachments: buildAttachmentsFromUrls(images),
  });
};

export const sendTicketCommentUpdatedMail = async ({
  to,
  ticketNo,
  oldComment,
  newComment,
  username,
  images = [],
  communityName,
}) => {
  const subject = `Comment updated on Ticket ${ticketNo}`;
  console.log("subject", subject);

  const html = `
    <p>Hello,</p>
    <p>A comment has been updated on your ticket <b>${ticketNo}</b>.</p>
    <p><b>Updated by:</b> ${username}</p>

    <p><b>Previous Comment:</b></p>
    <blockquote>${oldComment}</blockquote>

    <p><b>Updated Comment:</b></p>
    <blockquote>${newComment}</blockquote>

    <p>Property: ${communityName}</p>
    <br/>
    <p>Regards,<br/>${communityName} Support Team</p>
  `;

  await sendMailNotification({
    to,
    subject,

    html,
    attachments: buildAttachmentsFromUrls(images),
  });
};
