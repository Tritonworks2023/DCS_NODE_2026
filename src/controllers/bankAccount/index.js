const { Router } = require("express");
const router = Router();

const { createBank } = require("./create");
const { listBankAccount } = require("./list");
const { deleteBank } = require("./delete");
const { updateBankAccount } = require("./update");
const { getBankAccount } = require("./getbyid");
const { listBankDropDown } = require("./dropdown");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listBankAccount);
router.get("/listdropdown", verifyToken, listBankDropDown);
router.post("/create", verifyToken, createBank);
router.put("/delete/:id", verifyToken, deleteBank);
router.put("/update/:id", verifyToken, updateBankAccount);
router.get("/get/:id", verifyToken, getBankAccount);

module.exports = router;
