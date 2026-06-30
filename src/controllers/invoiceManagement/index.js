const { Router } = require("express");
const router = Router();

const { createTemplate } = require("./create");
const { listTemplate } = require("./list");
const { deleteTemplate } = require("./delete");
const { updateTemplate } = require("./update");
const { getTemplate } = require("./getbyid");
const { listTransactionCode } = require("./gettransactioncode");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listTemplate);
router.get("/listcode", verifyToken, listTransactionCode);
router.post("/create", createTemplate);
router.put("/delete/:id", verifyToken, deleteTemplate);
router.put("/update/:id", verifyToken, updateTemplate);
router.get("/get/:id", verifyToken, getTemplate);

module.exports = router;
