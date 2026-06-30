const { Router } = require("express");
const router = Router();

const { createBillCategory } = require("./create");
const { listBillCategories } = require("./list");
const { deleteBillCategory } = require("./delete");
const { updateBillCategory } = require("./update");
const { getBillCategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listBillCategories);
router.post("/create", verifyToken,createBillCategory);
router.put("/delete/:id",verifyToken, deleteBillCategory);
router.put("/update/:id",verifyToken, updateBillCategory);
router.get("/getbillcategory/:id",verifyToken, getBillCategory);

module.exports = router;
