const { Router } = require("express");
const router = Router();

const { addMember } = require("./create");
const { listCommitteeMembers } = require("./list");
const { deleteCommittee } = require("./delete");
const { updateCommiteeMember } = require("./update");
const { getCommitteeMember } = require("./getbyid");
const { verifyToken } = require("../../utils");

router.get("/list",verifyToken, listCommitteeMembers);
router.post("/create",verifyToken, addMember);
router.put("/delete/:id",verifyToken, deleteCommittee);
router.put("/update/:id",verifyToken, updateCommiteeMember);
router.get("/get/:id",verifyToken, getCommitteeMember);

module.exports = router;
