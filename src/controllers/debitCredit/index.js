const { Router } = require("express");
const router = Router();

const { createCD } = require("./create");
const { listCD } = require("./list");
const { deleteCD } = require("./delete");
const { updateCD } = require("./update");
const { getCD } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listCD);
router.post("/create", verifyToken, createCD);
router.put("/delete/:id", verifyToken, deleteCD);
router.put("/update/:id", verifyToken, updateCD);
router.get("/getCD/:id", verifyToken, getCD);

module.exports = router;
