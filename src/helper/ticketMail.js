import moment from "moment";
import { sendMailNotification } from "./ticketMainservice.js";

export const formatDescription = (desc = "") => {
  return desc
    .replace(/--[0-9a-fA-F]+/g, "")
    .replace(/charset=.*?\n/gi, "")
    .replace(/Â/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim()
    .replace(/\n/g, "<br>");
};

export const sendTicketCreatedMail = async ({ to, ticket, communityName }) => {
  const createdAtMY = moment(ticket.createdAt)
    .tz("Asia/Kuala_Lumpur")
    .format("DD MMM YYYY, hh:mm A");

  const subject = `Ticket Created – ${ticket.ticket_no}`;

  const template = `
  <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
    <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden;">

      <div style="background:#2f80ed; color:#ffffff; padding:15px;">
        <h2 style="margin:0;">🎫 Support Ticket Created</h2>
      </div>

      <div style="padding:20px; color:#333333;">
        <p><strong>Property:</strong> ${communityName}</p>
        <p><strong>Ticket No:</strong> ${ticket.ticket_no}</p>
         <p><strong>Created At:</strong> ${createdAtMY} (MYT)</p>
        <p><strong>Heading:</strong> ${ticket.ticket_heading}</p>
        <p><strong>Status:</strong>
          <span style="color:#2f80ed; font-weight:bold;">
            ${ticket.status}
          </span>
        </p>
        <p><strong>Priority:</strong>
          <span style="color:${
            ticket.priority === "high" ? "#e74c3c" : "#f39c12"
          }; font-weight:bold;">
            ${ticket.priority.toUpperCase()}
          </span>
        </p>

        <hr style="margin:20px 0;" />

        <p><strong>Description:</strong></p>
        <div style="background:#f9f9f9; padding:12px; border-radius:5px;">
          ${formatDescription(ticket.ticket_description)}
        </div>

        ${
          ticket.images?.length
            ? `
              <hr style="margin:20px 0;" />
              <p><strong>Attachments:</strong></p>
              ${ticket.images
                .map(
                  (img) =>
                    `<img src="${img}" style="max-width:100%; margin-bottom:10px; border-radius:6px;" />`
                )
                .join("")}
            `
            : ""
        }
      </div>
    </div>
  </div>
  `;

  await sendMailNotification({
    to,
    subject,
    text: `Ticket No: ${ticket.ticket_no}`,
    html: template,
  });
};
