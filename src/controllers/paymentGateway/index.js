const { Router } = require("express");
const router = Router();

const { createCollectId } = require("./create");
const { listRole } = require("./list");
const { deleteRole } = require("./delete");
const { updateRole } = require("./update");
const { getRole } = require("./getrole");
const { callBack } = require("./callback");
const { createBill } = require("./createBill");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listRole);
router.post("/create_collection", verifyToken, createCollectId);
router.post("/create_bill", verifyToken, createBill);
router.post("/callback/url", callBack);
router.put("/delete/:id", verifyToken, deleteRole);
router.put("/update/:id", verifyToken, updateRole);
router.get("/getrole/:id", verifyToken, getRole);

module.exports = router;
