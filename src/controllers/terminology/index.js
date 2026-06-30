const { Router } = require("express");
const router = Router();

const { createTerminology } = require("./create");
const { listTerminology } = require("./list");
const { deleteTerminology } = require("./delete");
const { updateTerminology } = require("./update");
const { getTerminology } = require("./getbyid");
const { listTerminologyType } = require("./terminologyType");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listTerminology);
router.post("/create", verifyToken, createTerminology);
router.put("/delete/:id", verifyToken, deleteTerminology);
router.put("/update/:id", verifyToken, updateTerminology);
router.get("/getterminology/:id", verifyToken, getTerminology);
router.get("/terminologytype", listTerminologyType);

module.exports = router;
