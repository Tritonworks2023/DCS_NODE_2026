const { Router } = require("express");
const router = Router();

const { createRegularVisitor } = require("./create");
const { listregularVisitors } = require("./list");
const { deleteRegularVisitors } = require("./delete");
const { updateRegularVisitor } = require("./update");
const { getRegularVisitor } = require("./getbyid");
const { verifyToken } = require("../../utils");
const { getByVisitor } = require("./getbyvisitor");

router.get("/list", verifyToken, listregularVisitors);
router.post("/create", verifyToken, createRegularVisitor);
router.put("/delete/:id", verifyToken, deleteRegularVisitors);
router.put("/update/:id", verifyToken, updateRegularVisitor);
router.get("/getbyvisitor/:id", verifyToken, getByVisitor);
router.get("/get/:id", verifyToken, getRegularVisitor);

module.exports = router;
