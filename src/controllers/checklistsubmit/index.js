const { Router } = require("express");
const router = Router();

const { createChecklistSubmit } = require("./create");
const { listSubmittedChecklist } = require("./list");
const { deleteSubmittedChecklist } = require("./delete");
const { updateSubmittedCheckList } = require("./update");
const { getSubmittedCheckList } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listSubmittedChecklist);
router.post("/create", verifyToken, createChecklistSubmit);
router.put("/delete/:id", verifyToken, deleteSubmittedChecklist);
router.put("/update/:id", verifyToken, updateSubmittedCheckList);
router.get("/:id", verifyToken, getSubmittedCheckList);

module.exports = router;
