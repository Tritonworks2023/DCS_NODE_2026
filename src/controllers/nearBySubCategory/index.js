const { Router } = require("express");
const router = Router();

const { createNearBySubCategory } = require("./create");
const { listNearBySubCategory } = require("./list");
const { deleteNearBySubCategory } = require("./delete");
const { updateNearBySubCategory } = require("./update");
const { getNearBySubcategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listNearBySubCategory);
router.post("/create", verifyToken, createNearBySubCategory);
router.put("/delete/:id", verifyToken, deleteNearBySubCategory);
router.put("/update/:id", verifyToken, updateNearBySubCategory);
router.get("/getNearBySubcategory/:id", verifyToken, getNearBySubcategory);

module.exports = router;
