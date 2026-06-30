const { Router } = require("express");
const router = Router();

const { createChecklist } = require("./create");
const { listChecklist } = require("./list");
const { deleteChecklist } = require("./delete");
const { updateCheckList } = require("./update");
const { getCheckList } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listChecklist);
router.post("/create", verifyToken, createChecklist);
router.put("/delete/:id", verifyToken, deleteChecklist);
router.put("/update/:id", verifyToken, updateCheckList);
router.get("/:id", verifyToken, getCheckList);

module.exports = router;
