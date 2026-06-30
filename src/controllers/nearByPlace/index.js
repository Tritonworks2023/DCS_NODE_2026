const { Router } = require("express");
const router = Router();

const { createNearByPlace } = require("./create");
const { listNearByPlace } = require("./list");
const { deleteNearByPlace } = require("./delete");
const { updateNearByPlace } = require("./update");
const { getNearByPlace } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listNearByPlace);
router.post("/create", verifyToken, createNearByPlace);
router.put("/delete/:id", verifyToken, deleteNearByPlace);
router.put("/update/:id", verifyToken, updateNearByPlace);
router.get("/getNearByPlace/:id", verifyToken, getNearByPlace);

module.exports = router;
