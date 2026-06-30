const { Router } = require("express");
const router = Router();

const { createVisitorType } = require("./create");
const { listVisitorType } = require("./list");
const { deleteVisitorType } = require("./delete");
const { updateVisitortype } = require("./update");
const { getVisitorType } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listVisitorType);
router.post("/create", verifyToken, createVisitorType);
router.put("/delete/:id", verifyToken, deleteVisitorType);
router.put("/update/:id", verifyToken, updateVisitortype);
router.get("/getVisitorType/:id", verifyToken, getVisitorType);

module.exports = router;
