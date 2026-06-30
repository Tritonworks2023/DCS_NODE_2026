const { Router } = require("express");
const router = Router();

const { createRole } = require("./create");
const { listRole } = require("./list");
const { deleteRole } = require("./delete");
const { updateRole } = require("./update");
const { getRole } = require("./getrole");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listRole);
router.post("/create",verifyToken, createRole);
router.put("/delete/:id",verifyToken, deleteRole);
router.put("/update/:id",verifyToken, updateRole);
router.get("/getrole/:id",verifyToken, getRole);

module.exports = router;
