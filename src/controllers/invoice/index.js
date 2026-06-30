const { Router } = require("express");
const router = Router();

const { createInvoice } = require("./create");
const { listInvoice } = require("./list");
const { deleteInvoice } = require("./delete");
const { updateInvoice } = require("./update");
const { getInvoice } = require("./getbyid");
const { downloadInvoice } = require("./pdfGenerate");
const { listInterestInvoice } = require("./listinterest");
const { listBillType } = require("./listbilltype");
const { verifyToken } = require("../../utils");

router.get("/list", listInvoice);
router.get("/listinterest", listInterestInvoice);
router.get("/listbilltype", listBillType);
router.post("/create", createInvoice);
router.post("/download", downloadInvoice);
router.put("/delete/:id", deleteInvoice);
router.put("/update/:id", updateInvoice);
router.get("/get/:id", getInvoice);

module.exports = router;
