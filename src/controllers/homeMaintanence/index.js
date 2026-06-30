const { Router } = require("express");
const router = Router();

const { createHomeMaintanence } = require("./create");
const { listHomeMaintanence } = require("./list");
const { deleteHomeMaintanence } = require("./delete");
const { updateHomeMaintanence } = require("./update");
const { getHomeMaintanence } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listHomeMaintanence);
router.post("/create",verifyToken, createHomeMaintanence);
router.put("/delete/:id",verifyToken, deleteHomeMaintanence);
router.put("/update/:id",verifyToken, updateHomeMaintanence);
router.get("/get/:id",verifyToken, getHomeMaintanence);

module.exports = router;
