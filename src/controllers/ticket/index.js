const express = require("express");
const router = express.Router();

const { ticketRaiseUsingMobile } = require("./create");
const { getTicketList, ticketType } = require("./getlist");
const { ticketStatusUpdate } = require("./updatestatus");
const { ticketRaiseCount } = require("./count");
const { ticketView } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.post("/create",verifyToken, ticketRaiseUsingMobile);
router.get("/list",verifyToken, getTicketList);
router.put("/update/:id",verifyToken, ticketStatusUpdate);
router.get("/view",verifyToken, ticketView);
router.get("/count",verifyToken, ticketRaiseCount);

router.get("/ticket_types",verifyToken, ticketType)

module.exports = router;
