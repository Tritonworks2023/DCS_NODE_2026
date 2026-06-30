const { Router } = require("express");
const router = Router();

const { createAssetCategory } = require("./create");
const { listAssetCategory } = require("./list");
const { deleteAssetCategory } = require("./delete");
const { updateAssetCategory } = require("./update");
const { getAssetCategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listAssetCategory);
router.post("/create", verifyToken,createAssetCategory);
router.put("/delete/:id",verifyToken, deleteAssetCategory);
router.put("/update/:id",verifyToken, updateAssetCategory);
router.get("/get/:id",verifyToken, getAssetCategory);

module.exports = router;
