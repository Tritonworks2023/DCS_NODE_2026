const { Router } = require("express");
const router = Router();

const { createAlertCategory } = require("./create");
const { listAlertCategory } = require("./list");
const { deleteAlertCategory } = require("./delete");
const { updateAlertCategory } = require("./update");
const { getAlertcategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listAlertCategory);
router.post("/create", verifyToken, createAlertCategory);
router.put("/delete/:id", verifyToken, deleteAlertCategory);
router.put("/update/:id", verifyToken, updateAlertCategory);
router.get("/getAlertcategory/:id", verifyToken, getAlertcategory);

module.exports = router;
