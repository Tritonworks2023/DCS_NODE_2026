const { Router } = require("express");
const router = Router();

const { createApartment } = require("./create");
const { listApartment } = require("./list");
const { deleteApartment } = require("./delete");
const { updateApartment } = require("./update");
const { getApartment } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listApartment);
router.post("/create",verifyToken, createApartment);
router.put("/delete/:id",verifyToken, deleteApartment);
router.put("/update/:id",verifyToken, updateApartment);
router.get("/getapartment/:id",verifyToken, getApartment);

module.exports = router;
