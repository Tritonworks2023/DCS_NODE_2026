const { Router } = require("express");
const router = Router();

const { createFlatManagement } = require("./create");
const { listFlatManagement } = require("./list");
const { deleteFlatManagement } = require("./delete");
const { updateFlatManagement } = require("./update");
const { getFlatManagement } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", listFlatManagement);
router.post("/create",verifyToken, createFlatManagement);
router.put("/delete/:id",verifyToken, deleteFlatManagement);
router.put("/update/:id",verifyToken, updateFlatManagement);
router.get("/getFlatManagement/:id",verifyToken, getFlatManagement);

module.exports = router;
