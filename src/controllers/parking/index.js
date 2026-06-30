const { Router } = require("express");
const router = Router();

const { createParking } = require("./create");
const { listParking } = require("./list");
const { deleteParking } = require("./delete");
const { updateParking } = require("./update");
const { getParking } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listParking);
router.post("/create",verifyToken, createParking);
router.put("/delete/:id",verifyToken, deleteParking);
router.put("/update/:id",verifyToken, updateParking);
router.get("/getparking/:id",verifyToken, getParking);

module.exports = router;
