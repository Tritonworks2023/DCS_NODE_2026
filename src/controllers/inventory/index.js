const { Router } = require("express");
const router = Router();

const { createInventory } = require("./create");
const { listInventory } = require("./list");
const { deleteInventory } = require("./delete");
const { updateInventory } = require("./update");
const { getInventory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listInventory);
router.post("/create",verifyToken, createInventory);
router.put("/delete/:id",verifyToken, deleteInventory);
router.put("/update/:id",verifyToken, updateInventory);
router.get("/get/:id",verifyToken, getInventory);

module.exports = router;
