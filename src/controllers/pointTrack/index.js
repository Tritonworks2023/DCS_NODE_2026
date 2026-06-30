const { Router } = require("express");
const router = Router();

const {
  Addpoints,
  getPointsByCommunity,
  Updatepoints,
  Deletepoint,
  getPoint,
} = require("./create");
const { verifyToken } = require("../../utils");

router.post("/addpoints", verifyToken, Addpoints);
router.get("/getpoints", verifyToken, getPointsByCommunity);
router.get("/getpoint/:id", verifyToken, getPoint);
router.put("/update/:id", verifyToken, Updatepoints);
router.put("/delete/:id", verifyToken, Deletepoint);

module.exports = router;
