const { Router } = require("express");
const   router = Router();

const { createVendor } = require("./create");
const { deleteVendor } = require("./delete");
const { getVendor } = require("./getvendor");
const { updatevendor } = require("./update");
const { listVendor } = require("./list");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listVendor);
router.post("/create",verifyToken, createVendor);
router.put("/delete/:id",verifyToken, deleteVendor);
router.put("/update/:id",verifyToken, updatevendor);
router.get("/getVendor/:id",verifyToken, getVendor);

module.exports = router;
