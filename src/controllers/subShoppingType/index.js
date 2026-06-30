const { Router } = require("express");
const router = Router();

const { createSubShoppingTypes } = require("./create");
const { listSubShoppingTypes } = require("./list");
const { deleteSubShoppingTypes } = require("./delete");
const { updateSubShoppingType } = require("./update");
const { getSubShoppingTypes } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listSubShoppingTypes);
router.post("/create",verifyToken, createSubShoppingTypes);
router.put("/delete/:id", verifyToken,deleteSubShoppingTypes);
router.put("/update/:id", verifyToken,updateSubShoppingType);
router.get("/getSubShoppingTypes/:id", verifyToken,getSubShoppingTypes);

module.exports = router;
