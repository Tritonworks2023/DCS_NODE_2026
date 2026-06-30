const { Router } = require("express");
const router = Router();

const { createPaymentVoucherAllocation } = require("./create");
const { listPaymentVoucherAllocation } = require("./list");
const { deleteVoucherAllocation } = require("./delete");
const { updatevoucherAllocation } = require("./update");
const { getVoucherAllocation } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listPaymentVoucherAllocation);
router.post("/create", verifyToken, createPaymentVoucherAllocation);
router.put("/delete/:id", verifyToken, deleteVoucherAllocation);
router.put("/update/:id", verifyToken, updatevoucherAllocation);
router.get("/get/:id", verifyToken, getVoucherAllocation);

module.exports = router;
