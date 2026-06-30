const { Router } = require("express");
const router = Router();

const { createExpence } = require("./create");
const { listExpences } = require("./list");
const { deleteExpence } = require("./delete");
const { updateExpence } = require("./update");
const { getExpence } = require("./getbyid");
const { createExpenceReport } = require("./report");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listExpences);
router.post("/create",verifyToken, createExpence);
router.post("/reports",verifyToken, createExpenceReport);
router.put("/delete/:id",verifyToken, deleteExpence);
router.put("/update/:id",verifyToken, updateExpence);
router.get("/get/:id",verifyToken, getExpence);

module.exports = router;
