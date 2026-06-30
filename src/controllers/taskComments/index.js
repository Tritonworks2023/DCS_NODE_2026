const { Router } = require("express");
const router = Router();

const { createTaskComment } = require("./create");
const { listTaskComments } = require("./list");
const { deleteTaskComment } = require("./delete");
const { updateTaskComment } = require("./update");
const { getTaskComment } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listTaskComments);
router.post("/create", verifyToken, createTaskComment);
router.put("/delete/:id", verifyToken, deleteTaskComment);
router.put("/update/:id", verifyToken, updateTaskComment);
router.get("/getTaskComment/:id", verifyToken, getTaskComment);

module.exports = router;
