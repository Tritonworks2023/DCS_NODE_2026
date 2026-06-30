const { Router } = require("express");
const router = Router();

const { createCommunityType } = require("./create");
const { listCommunityType } = require("./list");
const { deleteCommunityType } = require("./delete");
const { updateCommunityType } = require("./update");
const { getCommunityType } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listCommunityType);
router.post("/create",verifyToken, createCommunityType);
router.put("/delete/:id",verifyToken, deleteCommunityType);
router.put("/update/:id",verifyToken, updateCommunityType);
router.get("/gettype/:id",verifyToken, getCommunityType);

module.exports = router;
