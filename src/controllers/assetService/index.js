const { Router } = require("express");
const router = Router();

const { createAssetService } = require("./create");
const { listAssetService } = require("./list");
const { deleteAssetService } = require("./delete");
const { updateAssetService } = require("./update");
const { getAssetService } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listAssetService);
router.post("/create",verifyToken, createAssetService);
router.put("/delete/:id",verifyToken, deleteAssetService);
router.put("/update/:id",verifyToken, updateAssetService);
router.get("/get/:id",verifyToken, getAssetService);

module.exports = router;
