import moment from "moment";
import { sendMailNotification } from "./ticketMainservice.js";

export const sendTicketStatusUpdatedMail = async ({
  to,
  ticket,
  oldStatus,
  communityName,
  updatedByName,
}) => {
  // Safety check
  if (!to || !ticket) {
    console.error("Missing mail data", { to, ticket });
    return;
  }

  const subject = `Ticket Status Updated – ${ticket.ticket_no}`;
  console.log("updatedByName", updatedByName);
  console.log("????????????????????subject>>>>>>>>>>>>>>>>>>>>>>>>>", subject);

  // Show resolution comments only when present and ticket is closed/completed
  const showResolution = ticket.resolution_comments;

  const createdAtMY = moment(ticket.updatedAt)
    .tz("Asia/Kuala_Lumpur")
    .format("DD MMM YYYY, hh:mm A");

  const template = `
  <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
    <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden;">

      <div style="background:#6c5ce7; color:#ffffff; padding:15px;">
        <h2 style="margin:0;">🔔 Ticket Status Updated</h2>
      </div>

      <div style="padding:20px; color:#333;">
        <p><strong>Property:</strong> ${communityName}</p>
        <p><strong>Ticket No:</strong> ${ticket.ticket_no}</p>
        <p><strong>Heading:</strong> ${ticket.ticket_heading}</p>

        <hr />

      <p><strong>Previous Status:</strong> ${oldStatus?.toUpperCase()}</p>
<p><strong>Current Status:</strong> ${ticket.status?.toUpperCase()}</p>

        <p><strong>Updated By:</strong> ${updatedByName}</p>

        ${
          showResolution
            ? `
            <hr />
            <p><strong>Comments:</strong></p>
            <div style="background:#f1f2f6; padding:12px; border-left:4px solid #6c5ce7;">
              ${ticket.resolution_comments}
            </div>
            `
            : ""
        }

        <p style="margin-top:15px;">
          This is to inform you that the status of your ticket has been updated.
        </p>

        <p style="font-size:12px; color:#777;">
          <p><strong>Updated At:</strong> ${createdAtMY} (MYT)</p>
        </p>
      </div>
    </div>
  </div>
  `;

  // Send email
  await sendMailNotification({
    to,
    subject,
    text: `Ticket ${ticket.ticket_no} status updated`,
    html: template,
  });
};
