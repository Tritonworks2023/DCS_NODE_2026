const { Router } = require("express");
const router = Router();

const { createShoppingTypes } = require("./create");
const { listShoppingTypes } = require("./list");
const { deleteShoppingTypes } = require("./delete");
const { updateShoppingType } = require("./update");
const { getShoppingTypes } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", listShoppingTypes);
router.post("/create", createShoppingTypes);
router.put("/delete/:id", deleteShoppingTypes);
router.put("/update/:id", updateShoppingType);
router.get("/getShoppingTypes/:id", getShoppingTypes);

module.exports = router;
