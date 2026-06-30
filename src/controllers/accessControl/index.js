const { Router } = require("express");
const router = Router();

const { createAccess } = require("./create");
const { listAccess } = require("./list");
const { deleteAccess } = require("./delete");
const { updateAccess } = require("./update");
const { getAccess } = require("./getbyid");
const { listKeys } = require("./listkeys");
const { getAccessBy_id } = require("./get");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listAccess);
router.post("/create", verifyToken, createAccess);
router.put("/delete/:id", verifyToken, deleteAccess);
router.put("/update/:id", verifyToken, updateAccess);
router.get("/getAccess", verifyToken, getAccess);
router.get("/getAccessById/:id", verifyToken, getAccessBy_id);
router.get("/listkeys", listKeys);

module.exports = router;
