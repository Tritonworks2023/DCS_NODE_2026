const { Router } = require("express");
const router = Router();

const { newclientsite } = require("./create");
const { sitelist } = require("./list");
const { verifyToken } = require("../../utils");

router.post("/create", verifyToken, newclientsite);
router.get("/list", verifyToken, sitelist);

module.exports = router;
