const { Router } = require("express");
const router = Router();

const { createUsertype } = require("./create");
const { listUserType } = require("./list");
const { userTypedelete } = require("./delete");
const { updateUsertype } = require("./update");
const { getUserType } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listUserType);
router.post("/create",verifyToken, createUsertype);
router.put("/delete/:id",verifyToken, userTypedelete);
router.put("/update/:id",verifyToken, updateUsertype);
router.get("/getusertype/:id",verifyToken, getUserType);

module.exports = router;
