const { Router } = require("express");
const router = Router();

const { createSecurityManagement } = require("./create");
const { listSecurityManagement } = require("./list");
const { deleteSecurityManagement } = require("./delete");
const { updateSecurityManagement } = require("./update");
const { getSecurityManagement } = require("./getbyid");
const { verifyToken } = require("../../utils");
const mobileSecurityManagement = require('./mobileSecurityManagement')

router.get("/list",verifyToken, listSecurityManagement);
router.post("/create",verifyToken, createSecurityManagement);
router.put("/delete/:id",verifyToken, deleteSecurityManagement);
router.put("/update/:id",verifyToken, updateSecurityManagement);
router.get("/get/:id",verifyToken, getSecurityManagement);


router.get("/mobile/get/:id", mobileSecurityManagement.getSecurityDetails);
router.put("/mobile/update/:id", mobileSecurityManagement.updateSecurityDeatils);

module.exports = router;
