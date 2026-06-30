const { Router } = require("express");
const router = Router();

const { createHouseType } = require("./create");
const { listHouseType } = require("./list");
const { deleteHouseType } = require("./delete");
const { updateHouseType } = require("./update");
const { getHouseType } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listHouseType);
router.post("/create",verifyToken, createHouseType);
router.put("/delete/:id",verifyToken, deleteHouseType);
router.put("/update/:id",verifyToken, updateHouseType);
router.get("/gethousetype/:id",verifyToken, getHouseType);

module.exports = router;
