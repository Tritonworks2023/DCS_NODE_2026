const { Router } = require("express");
const router = Router();

const { listTerminologyDropdown } = require("./terminology");
const { listFlatNo } = require("./flatlist");
const { verifyToken } = require("../../utils");

router.get("/terminology",verifyToken, listTerminologyDropdown);
router.get("/flatno",verifyToken, listFlatNo);

module.exports = router;
