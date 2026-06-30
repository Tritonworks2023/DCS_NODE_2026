const { Router } = require("express");
const router = Router();

const { createLeaveBal } = require("./create");
const { listLeaveBal } = require("./list");
const { deleteLeaveBal } = require("./delete");
const { updateLeaveBal } = require("./update");
const { getLeaveBal } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listLeaveBal);
router.post("/create", verifyToken, createLeaveBal);
router.put("/delete/:id", verifyToken, deleteLeaveBal);
router.put("/update/:id", verifyToken, updateLeaveBal);
router.get("/get/:id", verifyToken, getLeaveBal);

module.exports = router;
