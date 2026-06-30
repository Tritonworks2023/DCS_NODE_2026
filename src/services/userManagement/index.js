const { createUser } = require("./create");
const { deleteUser } = require("./delete");
const { updateUser } = require("./update");
const { listUser } = require("./userlist");
const { userById } = require("./getuser");
const { listFamily } = require("./listfamily");
const { listMyEmployees } = require("./listEmployees");
const { listMyVisitors } = require("./myvisitors");
const { listRegularVisitors } = require("./myregularVisitors");
const { countData } = require("./count");
const { getActvities } = require("./activities");
const { updatePassword } = require("./updatePassword");
const { listDefaulters } = require("./defaulter_list");
const { listFamilyForApproval } = require("./family_approve_list");

module.exports = {
  listFamilyForApproval,
  listDefaulters,
  updatePassword,
  createUser,
  deleteUser,
  updateUser,
  listUser,
  userById,
  listFamily,
  listMyEmployees,
  listMyVisitors,
  listRegularVisitors,
  countData,
  getActvities,
};
