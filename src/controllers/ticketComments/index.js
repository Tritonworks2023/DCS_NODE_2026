const { Router } = require("express");
const router = Router();

const { createTicketComment } = require("./create");
const { listTicketComments } = require("./list");
const { deleteTicketComment } = require("./delete");
const { updateTicketComment } = require("./update");
const { getTicketComment } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listTicketComments);
router.post("/create", verifyToken, createTicketComment);
router.put("/delete/:id", verifyToken, deleteTicketComment);
router.put("/update/:id", verifyToken, updateTicketComment);
router.get("/getTicketComment/:id", verifyToken, getTicketComment);

module.exports = router;
