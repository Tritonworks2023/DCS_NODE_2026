const { Router } = require("express");
const router = Router();

const { createEmergencyContact } = require("./create");
const { listEmergencyContact } = require("./list");
const { deleteEmergencyContact } = require("./delete");
const { updateEmergencyContact } = require("./update");
const { getEmergencyContact } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listEmergencyContact);
router.post("/create",verifyToken, createEmergencyContact);
router.put("/delete/:id",verifyToken, deleteEmergencyContact);
router.put("/update/:id",verifyToken, updateEmergencyContact);
router.get("/getcontact/:id",verifyToken, getEmergencyContact);

module.exports = router;
