const { Router } = require("express");
const router = Router();

const { createTaxFiling } = require("./create");
const { listTaxFiling } = require("./list");
const { deletetaxFiling } = require("./delete");
const { updateTaxFiling } = require("./update");
const { getTaxFiling } = require("./get");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listTaxFiling);
router.post("/create",verifyToken, createTaxFiling);
router.put("/delete/:id",verifyToken, deletetaxFiling);
router.put("/update/:id",verifyToken, updateTaxFiling);
router.get("/get/:id",verifyToken, getTaxFiling);

module.exports = router;
