const { Router } = require("express");
const router = Router();

const { createPaymentVoucher } = require("./create");
const { listPaymentVoucher } = require("./list");
const { deleteVoucher } = require("./delete");
const { updatevoucher } = require("./update");
const { getVoucher } = require("./getbyid");
const { listSupplierTransactionCode } = require("./trnc_code_supplier");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listPaymentVoucher);
router.get("/list_supp_tran_code", verifyToken, listSupplierTransactionCode);
router.post("/create", verifyToken, createPaymentVoucher);
router.put("/delete/:id", verifyToken, deleteVoucher);
router.put("/update/:id", verifyToken, updatevoucher);
router.get("/getVoucher/:id", verifyToken, getVoucher);

module.exports = router;
