const { Router } = require("express");
const router = Router();

const { createTracking } = require("./create");
const { listTracking } = require("./list");
const { deleteTracking } = require("./delete");
const { updateTracking } = require("./update");
const { getTracking } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listTracking);
router.post("/create", verifyToken, createTracking);
router.put("/delete/:id", verifyToken, deleteTracking);
router.put("/update/:id", verifyToken, updateTracking);
router.get("/gettype/:id", verifyToken, getTracking);

module.exports = router;
