const { Router } = require("express");
const router = Router();

const { createCommunity } = require("./create");
const { listCommunity } = require("./list");
const { deleteCommunity } = require("./delete");
const { updateCommunity } = require("./update");
const { communityByid } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", listCommunity);
router.post("/create",verifyToken, createCommunity);
router.put("/delete/:id",verifyToken, deleteCommunity);
router.put("/update/:id",verifyToken, updateCommunity);
router.get("/getcommunity/:id",verifyToken, communityByid);

module.exports = router;
