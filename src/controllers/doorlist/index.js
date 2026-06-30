const { Router } = require("express");
const router = Router();

const { doorList } = require("./list");

const { verifyToken } = require("../../utils");
const { createDoorUser } = require("./create");



router.post("/create", createDoorUser);
router.get("/list", verifyToken, doorList);

module.exports = router;
