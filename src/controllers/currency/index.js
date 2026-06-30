const { Router } = require("express");
const router = Router();

const { listCurrency } = require("./list");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listCurrency);

module.exports = router;
