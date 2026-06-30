const { Router } = require("express");
const router = Router();

const { createInventoryTracking } = require("./create");
const { listInventoryTracking } = require("./list");
const { deleteInventoryTracking } = require("./delete");
const { updateInventoryTracking } = require("./update");
const { getInventoryTracking } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listInventoryTracking);
router.post("/create", verifyToken, createInventoryTracking);
router.put("/delete/:id", verifyToken, deleteInventoryTracking);
router.put("/update/:id", verifyToken, updateInventoryTracking);
router.get("/get/:id", verifyToken, getInventoryTracking);

module.exports = router;
