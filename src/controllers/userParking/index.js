const { Router } = require("express");
const router = Router();

const { createUserParking } = require("./create");
const { listAssignedParking } = require("./list");
const { deleteUserParking } = require("./delete");
const { updateAssignedParking } = require("./update");
const { getUserParking } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listAssignedParking);
router.post("/create", verifyToken, createUserParking);
router.put("/delete/:id", verifyToken, deleteUserParking);
router.put("/update/:id", verifyToken, updateAssignedParking);
router.get("/getUserParking/:id", verifyToken, getUserParking);

module.exports = router;
