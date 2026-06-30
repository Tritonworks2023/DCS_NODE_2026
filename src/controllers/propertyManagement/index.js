const { Router } = require("express");
const router = Router();

const { createPropertyManagement } = require("./create");
const { listPropertyManagement } = require("./list");
const { deletePropertyManagement } = require("./delete");
const { updatePropertyManagement } = require("./update");
const { getPropertyManagement } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listPropertyManagement);
router.post("/create",verifyToken, createPropertyManagement);
router.put("/delete/:id",verifyToken, deletePropertyManagement);
router.put("/update/:id",verifyToken, updatePropertyManagement);
router.get("/get/:id",verifyToken, getPropertyManagement);

module.exports = router;
