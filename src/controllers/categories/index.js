const { Router } = require("express");
const router = Router();

const { createCategory } = require("./create");
const { listCategories } = require("./list");
const { deleteCategory } = require("./delete");
const { updateCategory } = require("./update");
const { getCategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listCategories);
router.post("/create",verifyToken, createCategory);
router.put("/delete/:id",verifyToken, deleteCategory);
router.put("/update/:id",verifyToken, updateCategory);
router.get("/getcategory/:id",verifyToken, getCategory);

module.exports = router;
