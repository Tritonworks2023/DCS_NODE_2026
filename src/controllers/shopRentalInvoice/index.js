const { Router } = require("express");
const router = Router();

const { createShopInv } = require("./create");
const { listShopInv } = require("./list");
const { deleteShopInv } = require("./delete");
const { updateShopInv } = require("./update");
const { getShopInv } = require("./getbyid");
const { listStore } = require("./liststore");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listShopInv);
router.get("/liststore", verifyToken, listStore);
router.post("/create", verifyToken, createShopInv);
router.put("/delete/:id", verifyToken, deleteShopInv);
router.put("/update/:id", verifyToken, updateShopInv);
router.get("/getShopInv/:id", verifyToken, getShopInv);

module.exports = router;
