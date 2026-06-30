const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");
const mongoose = require("mongoose");
const tickets = require("../../model/tickets.model");

// CREATE QR API


router.post("/create", async (req, res) => {
  try {
    const data = req.body;

    // Get last ticket
    const lastTicket = await tickets
      .findOne({
        ticket_no: { $regex: /^TKT-W-\d+$/ },
      })
      .sort({ createdAt: -1 });

    let nextNumber = 1;

    if (lastTicket && lastTicket.ticket_no) {
      const lastNumber = parseInt(
        lastTicket.ticket_no.split("TKT-W-")[1]
      );

      nextNumber = lastNumber + 1;
    }

    // Format Ticket Number
    const ticket_no = `TKT-W-${String(nextNumber).padStart(5, "0")}`;

    // Add extra fields
    data.status = "Open";
    data.raised_for = "community";
    data.web_ticket = true;
    data.ticket_no = ticket_no;

    // Save Ticket
    const saveData = new tickets(data);

    const result = await saveData.save();

    return res.status(200).json({
      Status: "Success",
      Message: "Ticket created successfully",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      Status: "Failed",
      Message: "Ticket creation failed",
      Data: {},
      Code: 500,
      Error: error.message,
    });
  }
});



module.exports = router;