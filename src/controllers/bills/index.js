const { Router } = require("express");
const router = Router();

const { createBill } = require("./create");
const { listBill } = require("./list");
const { deleteBill } = require("./delete");
const { updateBill } = require("./update");
const { getBill } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listBill);
router.post("/create",verifyToken, createBill);
router.put("/delete/:id",verifyToken, deleteBill);
router.put("/update/:id", verifyToken,updateBill);
router.get("/getbill/:id",verifyToken, getBill);

module.exports = router;
