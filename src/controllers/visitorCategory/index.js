const { Router } = require("express");
const router = Router();

const { createVisitorCategory } = require("./create");
const { listVisitorCategory } = require("./list");
const { deleteVisitorCategory } = require("./delete");
const { updateVisitorCategory } = require("./update");
const { getVisitorcategory } = require("./getrole");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listVisitorCategory);
router.post("/create", verifyToken, createVisitorCategory);
router.put("/delete/:id", verifyToken, deleteVisitorCategory);
router.put("/update/:id", verifyToken, updateVisitorCategory);
router.get("/get/:id", verifyToken, getVisitorcategory);

module.exports = router;
