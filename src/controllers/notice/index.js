const { Router } = require("express");
const router = Router();

const { createNotice } = require("./create");
const { listNotice } = require("./list");
const { deleteNotice } = require("./delete");
const { updateNotice } = require("./update");
const { getNotice } = require("./getbyid");
const { updateViewNotice } = require("./updateview");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listNotice);
router.post("/create",verifyToken, createNotice);
router.put("/delete/:id",verifyToken, deleteNotice);
router.put("/update/:id",verifyToken, updateNotice);
router.put("/updateview/:id",verifyToken, updateViewNotice);
router.get("/getNotice/:id",verifyToken, getNotice);

module.exports = router;
