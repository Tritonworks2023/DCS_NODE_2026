const { Router } = require("express");
const router = Router();

const { creatLanguage } = require("./create");
const { listLanguage } = require("./list");
const { deleteLanguage } = require("./delete");
const { updateLanguage } = require("./update");
const { getLanguage } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listLanguage);
router.post("/create",verifyToken, creatLanguage);
router.put("/delete/:id",verifyToken, deleteLanguage);
router.put("/update/:id",verifyToken, updateLanguage);
router.get("/getLanguage/:id",verifyToken, getLanguage);

module.exports = router;
