const { Router } = require("express");
const router = Router();

const { createChargeSetup } = require("./create");
const { listChargeSetup } = require("./list");
const { deleteChargeSetup } = require("./delete");
const { updateChargeSetup } = require("./update");
const { getChargeSetup } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listChargeSetup);
router.post("/create", verifyToken, createChargeSetup);
router.put("/delete/:id", verifyToken, deleteChargeSetup);
router.put("/update/:id", verifyToken, updateChargeSetup);
router.get("/get/:id", verifyToken, getChargeSetup);

module.exports = router;
