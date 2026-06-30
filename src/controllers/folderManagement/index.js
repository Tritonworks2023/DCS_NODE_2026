const { Router } = require("express");
const router = Router();

const { createFolder } = require("./create");
const { listFolder } = require("./list");
const { deleteFolder } = require("./delete");
const { updateFolder } = require("./update");
const { getFolder } = require("./getbyid");
const { listFilesInsideFolder } = require("./listfilesinsidedir");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listFolder);
router.get("/listfiles", verifyToken, listFilesInsideFolder);
router.post("/create", verifyToken, createFolder);
router.put("/delete/:id", verifyToken, deleteFolder);
router.put("/update/:id", verifyToken, updateFolder);
router.get("/get", verifyToken, getFolder);

module.exports = router;
