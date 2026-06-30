const { Router } = require("express");
const router = Router();

const { submitChangeAddress } = require("./create");
const { listSubmittedForm } = require("./list");
const { deleteForm } = require("./delete");
const { updateSubmittedForm } = require("./update");
const { getForm } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listSubmittedForm);
router.post("/create", verifyToken, submitChangeAddress);
router.put("/delete/:id", verifyToken, deleteForm);
router.put("/update/:id", verifyToken, updateSubmittedForm);
router.get("/getForm/:id", verifyToken, getForm);

module.exports = router;
