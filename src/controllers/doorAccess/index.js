const { Router } = require("express");
const router = Router();

const { createChecklistTitle } = require("./create");
const { listChecklistTitle } = require("./list");
const { deleteChecklistTitle } = require("./delete");
const { updateCheckListTitle } = require("./update");
const { getUserForDoorAccess } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listChecklistTitle);
router.post("/create", verifyToken, createChecklistTitle);
router.put("/delete/:id", verifyToken, deleteChecklistTitle);
router.put("/update/:id", verifyToken, updateCheckListTitle);
router.get("/get/:id", verifyToken, getUserForDoorAccess);

module.exports = router;
