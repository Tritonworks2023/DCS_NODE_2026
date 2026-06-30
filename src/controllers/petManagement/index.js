const { Router } = require("express");
const router = Router();

const { createPet } = require("./create");
const { listPets } = require("./list");
const { removePet } = require("./delete");
const { updatePet } = require("./update");
const { getPet } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listPets);
router.post("/create",verifyToken, createPet);
router.put("/delete/:id",verifyToken, removePet);
router.put("/update/:id",verifyToken, updatePet);
router.get("/getpet/:id",verifyToken, getPet);

module.exports = router;
