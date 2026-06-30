const { Router } = require("express");
const router = Router();

const { postAd } = require("./create");
const { listAds } = require("./list");
const { deleteAd } = require("./delete");
const { updateAd } = require("./update");
const { getAd } = require("./getbyid");
const { updateLike } = require("./likes");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listAds);
router.post("/create",verifyToken, postAd);
router.put("/update/:id",verifyToken, updateAd);
router.put("/updatelike/:id",verifyToken, updateLike);
router.put("/delete/:id",verifyToken, deleteAd);
router.get("/getAd/:id",verifyToken, getAd);

module.exports = router;
