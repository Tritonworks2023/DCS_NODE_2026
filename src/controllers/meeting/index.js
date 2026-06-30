const { Router } = require("express");
const router = Router();

const { createMeeting } = require("./create");
const { listMeetings } = require("./list");
const { deleteMeeting } = require("./delete");
const { updateMeeting } = require("./update");
const { getMeeting } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listMeetings);
router.post("/create",verifyToken, createMeeting);
router.put("/delete/:id",verifyToken, deleteMeeting);
router.put("/update/:id",verifyToken, updateMeeting);
router.get("/getmeeting/:id",verifyToken, getMeeting);

module.exports = router;
