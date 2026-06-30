const { Router } = require("express");
const router = Router();

const { createBanner } = require("./create");
const { listBanner } = require("./list");
const { deleteBanner } = require("./delete");
const { updateBanner } = require("./update");
const { getBanner } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listBanner);
router.post("/create",verifyToken, createBanner);
router.put("/delete/:id", verifyToken,deleteBanner);
router.put("/update/:id", verifyToken,updateBanner);
router.get("/getbanner/:id", verifyToken,getBanner);

module.exports = router;
