const { Router } = require("express");
const router = Router();

const { dashboardCount, getfullinvoice, invoicePending, paymentAging ,incomeExpenseSummary,budgetSummaryByCategory} = require("./get");
const { verifyToken } = require("../../utils");

router.get("/count/:id",verifyToken, dashboardCount);

// for invoice dashboard

router.get("/invoice/:id",getfullinvoice)

router.get("/invoicestatus/:id", invoicePending);

router.get("/invoiceAging/:id", paymentAging)


router.get("/incomeExpenseSummary/:id",incomeExpenseSummary)

router.get("/budgetSummary/:id",budgetSummaryByCategory)

module.exports = router;
