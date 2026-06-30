const { Router } = require("express");
const router = Router();

const { createAdvance } = require("./create");
const { listResidentAdv } = require("./list");
const { deleteResidentAdv } = require("./delete");
const { updateResidentAdv } = require("./update");
const { getResidentAdv } = require("./get");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listResidentAdv);
router.post("/create", verifyToken, createAdvance);
router.put("/delete/:id", verifyToken, deleteResidentAdv);
router.put("/update/:id", verifyToken, updateResidentAdv);
router.get("/get/:id", verifyToken, getResidentAdv);

module.exports = router;
