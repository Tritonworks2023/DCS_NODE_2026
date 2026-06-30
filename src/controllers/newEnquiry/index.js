const { Router } = require("express");
const router = Router();

const { createEnquiry } = require("./create");
const { listEnquiry } = require("./list");
const { deleteEnquiry } = require("./delete");
const { updateEnquiry } = require("./update");
const { getEnquiry } = require("./getbyid");

router.get("/list", listEnquiry);
router.post("/create", createEnquiry);
router.put("/delete/:id", deleteEnquiry);
router.put("/update/:id", updateEnquiry);
router.get("/getEnquiry/:id", getEnquiry);

module.exports = router;
