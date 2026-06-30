const { Router } = require("express");
const router = Router();

const { createLocation } = require("./create");
const { listLocations } = require("./list");
const { deleteLocation } = require("./delete");
const { updateLocation } = require("./update");
const { getLocation } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listLocations);
router.post("/create",verifyToken, createLocation);
router.put("/delete/:id",verifyToken, deleteLocation);
router.put("/update/:id",verifyToken, updateLocation);
router.get("/get/:id",verifyToken, getLocation);

module.exports = router;
