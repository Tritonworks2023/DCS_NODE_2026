const { Router } = require("express");
const router = Router();

const { createChecklistCategory } = require("./create");
const { listChecklistCategory } = require("./list");
const { deleteChecklistCategory } = require("./delete");
const { updateChecklistCategory } = require("./update");
const { getChecklistCategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listChecklistCategory);
router.post("/create", verifyToken, createChecklistCategory);
router.put("/delete/:id", verifyToken, deleteChecklistCategory);
router.put("/update/:id", verifyToken, updateChecklistCategory);
router.get("/:id", verifyToken, getChecklistCategory);

module.exports = router;
