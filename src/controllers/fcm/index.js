const { Router } = require("express");
const router = Router();

const { createFmc } = require("./create");
const { listFmc } = require("./list");
const { deleteFmc } = require("./delete");
const { updateFmc } = require("./update");
const { getFmc } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listFmc);
router.post("/create",verifyToken, createFmc);
router.put("/delete/:id",verifyToken, deleteFmc);
router.put("/update/:id",verifyToken, updateFmc);
router.get("/getFmc/:id",verifyToken, getFmc);

module.exports = router;
