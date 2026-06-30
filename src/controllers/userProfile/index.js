const { Router } = require("express");
const router = Router();
const crudUserProfile = require('./userProfile')
const { verifyToken } = require("../../utils");
router.post("/create", verifyToken, crudUserProfile.createUserProfile);
router.get("/listUsers", verifyToken, crudUserProfile.listUserProfiles);
router.post("/getUser", verifyToken, crudUserProfile.getSpecificUser);
router.put("/edit/:id", verifyToken, crudUserProfile.updateUserProfile);
router.post("/delete/:id", verifyToken, crudUserProfile.deleteUserProfile);

module.exports = router;
