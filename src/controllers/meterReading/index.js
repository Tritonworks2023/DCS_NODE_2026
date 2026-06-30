const { Router } = require("express");
const router = Router();

const { createReading } = require("./create");
const { listWaterReading } = require("./list");
const { deleteReading } = require("./delete");
const { upadateReading } = require("./update");
const { getData } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listWaterReading);
router.post("/create", verifyToken, createReading);
router.put("/delete/:id", verifyToken, deleteReading);
router.put("/update/:id", verifyToken, upadateReading);
router.get("/getData/:id", verifyToken, getData);

module.exports = router;
