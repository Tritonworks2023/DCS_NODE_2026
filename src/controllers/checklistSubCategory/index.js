const { Router } = require("express");
const router = Router();

const { createChecklistSubCategory } = require("./create");
const { listChecklistSubCategory } = require("./list");
const { deleteChecklistSubcategory } = require("./delete");
const { updateChecklistSubcategory } = require("./update");
const { getChecklistSubcategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listChecklistSubCategory);
router.post("/create", verifyToken, createChecklistSubCategory);
router.put("/delete/:id", verifyToken, deleteChecklistSubcategory);
router.put("/update/:id", verifyToken, updateChecklistSubcategory);
router.get("/:id", verifyToken, getChecklistSubcategory);

module.exports = router;
