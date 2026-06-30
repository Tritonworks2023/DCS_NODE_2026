const { Router } = require("express");
const router = Router();

const { addmapuserlist } = require("./mapuser");
const { shiftmeeting } = require("./shiftmeetingCreate");
const { sitelistbyuser } = require("./sitelist");
const { listShiftmeeting } = require("./shiftmeetinglist");
const { verifyToken } = require("../../utils");

router.get("/mapTracking/sitelistbyuser", verifyToken, sitelistbyuser);
router.post("/mapTracking/addmapuserlist", verifyToken, addmapuserlist);
router.post("/shiftmeeting/create", verifyToken, shiftmeeting);
router.post("/shiftmeeting/list", verifyToken, listShiftmeeting);

module.exports = router;
