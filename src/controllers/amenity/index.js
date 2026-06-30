const { Router } = require("express");
const router = Router();

const { createAmenity } = require("./create");
const { listAmenities } = require("./list");
const { deleteAmenity } = require("./delete");
const { updateAmenity } = require("./update");
const { getAmenity } = require("./getbyid");
const { createSlot } = require("./slotShedule");
const { listSlots } = require("./listslot");
const { createBooking } = require("./booking");
const { listBooking } = require("./listBooking");
const { updateHoldStatus } = require("./updateHoldStatus");
const { updateBooking } = require("./updatebooking");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listAmenities);
router.get("/listslots", verifyToken, listSlots);
router.get("/listbooking", listBooking);
router.post("/create", verifyToken, createAmenity);
router.post("/createbooking", verifyToken, createBooking);
router.post("/generateslot", verifyToken, createSlot);
router.put("/delete/:id", verifyToken, deleteAmenity);
router.put("/update/:id", verifyToken, updateAmenity);
router.get("/getamenity/:id", verifyToken, getAmenity);
router.post("/holdslot", verifyToken, updateHoldStatus);
router.put("/updatebooking/:id", verifyToken, updateBooking);

module.exports = router;
