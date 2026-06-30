const { Router } = require("express");
const router = Router();

const { createBudgetAccounts } = require("./create");
const { listBudgetAccounts } = require("./list");
const { deleteBudgetAccounts } = require("./delete");
const { updateBudgetAccounts } = require("./update");
const { getBudgetAccount } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listBudgetAccounts);
router.post("/create",verifyToken, createBudgetAccounts);
router.put("/delete/:id",verifyToken, deleteBudgetAccounts);
router.put("/update/:id",verifyToken, updateBudgetAccounts);
router.get("/get/:id",verifyToken, getBudgetAccount);

module.exports = router;
