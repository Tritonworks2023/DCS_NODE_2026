const { Router } = require("express");
const router = Router();

const { createNearByCategory } = require("./create");
const { listNearByCategory } = require("./list");
const { deleteNearByCategory } = require("./delete");
const { updateNearByCategory } = require("./update");
const { getNearBycategory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listNearByCategory);
router.post("/create",verifyToken, createNearByCategory);
router.put("/delete/:id",verifyToken, deleteNearByCategory);
router.put("/update/:id",verifyToken, updateNearByCategory);
router.get("/getNearBycategory/:id",verifyToken, getNearBycategory);

module.exports = router;
