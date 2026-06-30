const { Router } = require("express");
const router = Router();

const { createPurchase } = require("./create");
const { listPurchase } = require("./list");
const { deletePurchase } = require("./delete");
const { updatePurchase } = require("./update");
const { getPurchase } = require("./getbyid");
const { verifyToken } = require("../../utils");
const { approvePurchase } = require("./approveStatus");

router.get("/list", verifyToken, listPurchase);
router.post("/create", verifyToken, createPurchase);
router.put("/delete/:id", verifyToken, deletePurchase);
router.put("/update/:id", verifyToken, updatePurchase);
router.get("/get/:id", verifyToken, getPurchase);

// for approve
router.put("/approval/:id", approvePurchase);

module.exports = router;
