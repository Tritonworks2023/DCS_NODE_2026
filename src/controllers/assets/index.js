const { Router } = require("express");
const router = Router();

const { createAsset } = require("./create");
const { listAsset } = require("./list");
const { deleteAsset } = require("./delete");
const { updateAsset } = require("./update");
const { getAsset } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listAsset);
router.post("/create",verifyToken, createAsset);
router.put("/delete/:id",verifyToken, deleteAsset);
router.put("/update/:id",verifyToken, updateAsset);
router.get("/get/:id",verifyToken, getAsset);

module.exports = router;
