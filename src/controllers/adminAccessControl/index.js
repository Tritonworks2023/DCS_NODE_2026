const { Router } = require("express");
const router = Router();

const { createAdminAccess } = require("./create");
const { listAdminAccess } = require("./list");
const { deleteAdminAccess } = require("./delete");
const { updateAdminAccess } = require("./update");
const {  getAccessByid } = require("./get");
const { listKeys } = require("./listkeys");
const { getAccess } = require("./getAccess");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listAdminAccess);
router.post("/create", verifyToken, createAdminAccess);
router.put("/delete/:id", verifyToken, deleteAdminAccess);
router.put("/update/:id", verifyToken, updateAdminAccess);
router.get("/getAccess", verifyToken, getAccess);
router.get("/getAccessById/:id", verifyToken, getAccessByid);
router.get("/listkeys", listKeys);

module.exports = router;
