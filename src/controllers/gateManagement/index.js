const { Router } = require("express");
const router = Router();

const { createGate } = require("./create");
const { listCommunityGate } = require("./list");
const { deleteGate } = require("./delete");
const { updateCommunityGate } = require("./update");
const { getGate } = require("./getbyid");
const { assignGate } = require("./assignGate");
const { listAssignedGate } = require("./listAssignedGate");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listCommunityGate);
router.get("/listassignedgate",verifyToken, listAssignedGate);
router.post("/create",verifyToken, createGate);
router.post("/assign",verifyToken, assignGate);
router.put("/delete/:id",verifyToken, deleteGate);
router.put("/update/:id",verifyToken, updateCommunityGate);
router.get("/getGate/:id",verifyToken, getGate);

module.exports = router;
