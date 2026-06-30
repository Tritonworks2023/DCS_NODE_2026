const { Router } = require("express");
const router = Router();

const { notify } = require("./create");
const { listNotification } = require("./list");
const { deleteNotify } = require("./delete");
const { updateNotification } = require("./update");
const { getNotification } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listNotification);
router.post("/notify", notify);
router.put("/delete/:id", verifyToken, deleteNotify);
router.put("/update/:id", verifyToken, updateNotification);
router.get("/getNotification/:id", verifyToken, getNotification);

module.exports = router;
