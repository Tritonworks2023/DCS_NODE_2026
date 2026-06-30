const { Router } = require("express");
const router = Router();

const { createVisitor } = require("./create");
const { listVisitor } = require("./list");
const { deleteVisitor } = require("./delete");
const { updateVisitor } = require("./update");
const { getVisitor } = require("./getbyid");
const { getVisitorByIC } = require("./getByIC");
const { listCondoUsingFilter } = require("./listusingcondo");
const { autoApproveStatus } = require("./autoapprove");
const { listLevel } = require("./listlevel");
const { listTimeExceededVisitors } = require("./listByTime");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listVisitor);
router.get("/listexceededvisitors", listTimeExceededVisitors); // list exit exceeded visitors
router.get("/ic", verifyToken, getVisitorByIC);
router.post("/create", verifyToken, createVisitor);
router.put("/delete/:id", verifyToken, deleteVisitor);
router.put("/update/:id", verifyToken, updateVisitor);
router.get("/getVisitor/:id", verifyToken, getVisitor);
router.get("/listCondoUsingFilter", verifyToken, listCondoUsingFilter);
router.get("/autoApproveStatus", verifyToken, autoApproveStatus);
router.get("/listLevel", verifyToken, listLevel);

module.exports = router;
