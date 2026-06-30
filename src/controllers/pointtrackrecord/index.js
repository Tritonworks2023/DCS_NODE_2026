const { Router } = require("express");
const router = Router();

const { getPointsRecord, createrecord } = require("./create");
const { verifyToken } = require("../../utils");

router.post("/createrecord", verifyToken, createrecord);
router.get("/getrecords", verifyToken, getPointsRecord);

module.exports = router;
