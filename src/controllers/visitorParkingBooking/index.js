const { Router } = require("express");
const router = Router();

const { createVisitorParkingBooking } = require("./create");
const { listVisitorParkingBooking } = require("./list");
const { deleteVisitorParkingBooking } = require("./delete");
const { updateVisitorParkingBooking } = require("./update");
const { getVisitorParkingBooking } = require("./getrole");
const { listVisitorParking } = require("./visitorParkinglist");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listVisitorParkingBooking);
router.get("/listvisitorparking", verifyToken, listVisitorParking);
router.post("/create", verifyToken, createVisitorParkingBooking);
router.put("/delete/:id", verifyToken, deleteVisitorParkingBooking);
router.put("/update/:id", verifyToken, updateVisitorParkingBooking);
router.get("/get/:id", verifyToken, getVisitorParkingBooking);

module.exports = router;
