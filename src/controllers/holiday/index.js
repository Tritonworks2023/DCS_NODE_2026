const { Router } = require("express");
const router = Router();

const { createHoliday } = require("./create");
const { listHoliday } = require("./list");
const { deleteHoliday } = require("./delete");
const { updateHoliday } = require("./update");
const { getHoliday } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listHoliday);
router.post("/create", verifyToken, createHoliday);
router.put("/delete/:id", verifyToken, deleteHoliday);
router.put("/update/:id", verifyToken, updateHoliday);
router.get("/getHoliday/:id", verifyToken, getHoliday);

module.exports = router;
