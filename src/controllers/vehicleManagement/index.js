const { Router } = require("express");
const router = Router();

const { createVehicle } = require("./create");
const { listVehicles } = require("./list");
const { removeVehicle } = require("./delete");
const { updateVehicle } = require("./update");
const { getVehicle } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listVehicles);
router.post("/create",verifyToken, createVehicle);
router.put("/delete/:id",verifyToken, removeVehicle);
router.put("/update/:id",verifyToken, updateVehicle);
router.get("/getvehicle/:id",verifyToken, getVehicle);

module.exports = router;
