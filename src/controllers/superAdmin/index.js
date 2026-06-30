const { Router } = require("express");
const router = Router();

const { createSuperAdmin } = require("./create");
const { listSuperAdmin } = require("./list");
const { deleteSuperAdmin } = require("./delete");
const { updateSuperAdmin } = require("./update");
const { getSuperAdmin } = require("./get");
// const { verifyToken } = require("../../utils");

router.get("/list", listSuperAdmin);
router.post("/create", createSuperAdmin);
router.put("/delete/:id", deleteSuperAdmin);
router.put("/update/:id", updateSuperAdmin);
router.get("/get/:id", getSuperAdmin);

module.exports = router;
