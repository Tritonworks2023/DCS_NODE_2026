const { Router } = require("express");
const router = Router();

const { createTax } = require("./create");
const { listTax } = require("./list");
const { deleteTax } = require("./delete");
const { updateTax } = require("./update");
const { getTax } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listTax);
router.post("/create", verifyToken, createTax);
router.put("/delete/:id", verifyToken, deleteTax);
router.put("/update/:id", verifyToken, updateTax);
router.get("/get/:id", verifyToken, getTax);

module.exports = router;
