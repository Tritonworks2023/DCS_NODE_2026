const { Router } = require("express");
const router = Router();

const { securityAlertCreate } = require("./create");
const { listSecurityAlert } = require("./list");
const { securityAlertDelete } = require("./delete");
const { updateSecurityAlert } = require("./update");
const { getSecurityAlert } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listSecurityAlert);
router.post("/create", verifyToken, securityAlertCreate);
router.put("/delete/:id", verifyToken, securityAlertDelete);
router.put("/update/:id", verifyToken, updateSecurityAlert);
router.get("/getSecurityAlert/:id", verifyToken, getSecurityAlert);

module.exports = router;
