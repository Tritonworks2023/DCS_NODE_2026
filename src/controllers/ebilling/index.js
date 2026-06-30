const { Router } = require("express");
const router = Router();

const { createEbilling } = require("./create");
const { listEbilling } = require("./list");
const { deleteEbilling } = require("./delete");
const { updateEbilling } = require("./update");
const { getEbilling } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listEbilling);
router.post("/create", verifyToken, createEbilling);
router.put("/delete/:id", verifyToken, deleteEbilling);
router.put("/update/:id", verifyToken, updateEbilling);
router.get("/getEbilling/:id", verifyToken, getEbilling);

module.exports = router;
