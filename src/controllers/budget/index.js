const { Router } = require("express");
const router = Router();

const { createBudget } = require("./create");
const { listBudget } = require("./list");
const { deleteBudget } = require("./delete");
const { updateBudget } = require("./update");
const { getBudget } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listBudget);
router.post("/create",verifyToken, createBudget);
router.put("/delete/:id",verifyToken, deleteBudget);
router.put("/update/:id",verifyToken, updateBudget);
router.get("/get/:id",verifyToken, getBudget);

module.exports = router;
