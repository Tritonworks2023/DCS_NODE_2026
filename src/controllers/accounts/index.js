const { Router } = require("express");
const router = Router();

const { cashFlow } = require("./cashflow");
const { expenceList } = require("./listexpense");
const { incomeReport } = require("./incomeReport");
const { verifyToken } = require("../../utils");

router.get("/get",verifyToken, cashFlow);
router.get("/expence",verifyToken, expenceList);
router.get("/incomereport",verifyToken, incomeReport);

module.exports = router;
