const { addMember } = require("./create");
const { listCommitteeMembers } = require("./list");
const { deleteCommittee } = require("./delete");
const { updateCommiteeMember } = require("./update");
const { getCommitteeMember } = require("./get");

module.exports = {
  addMember,
  deleteCommittee,
  updateCommiteeMember,
  listCommitteeMembers,
  getCommitteeMember,
};
