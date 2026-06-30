const { Router } = require("express");
const router = Router();

const { createSubAlertCategory } = require("./create");
const { listAlertSubCategory } = require("./list");
const { deleteSubAlertCategory } = require("./delete");
const { updateAlertSubCategory } = require("./update");
const { getAlertSubcategory, getAlertSubcategoryByCat } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listAlertSubCategory);
router.post("/create", verifyToken, createSubAlertCategory);
router.put("/delete/:id", verifyToken, deleteSubAlertCategory);
router.put("/update/:id", verifyToken, updateAlertSubCategory);
router.get("/getAlertSubcategoryByCat/:id", verifyToken, getAlertSubcategoryByCat);
router.get("/getAlertSubcategory/:id", verifyToken, getAlertSubcategory);

module.exports = router;
