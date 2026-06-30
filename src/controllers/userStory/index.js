const { Router } = require("express");
const router = Router();

const { createStory } = require("./create");
const { listStory } = require("./list");
const { deleteStory } = require("./delete");
const { updateStory } = require("./update");
const { getStory } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list", verifyToken, listStory);
router.post("/create", verifyToken, createStory);
router.put("/delete/:id", verifyToken, deleteStory);
router.put("/update/:id", verifyToken, updateStory);
router.get("/getStory/:id", verifyToken, getStory);

module.exports = router;
