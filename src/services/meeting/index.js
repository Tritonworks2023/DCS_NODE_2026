const { createMeeting } = require("./create");
const { listMeetings } = require("./list");
const { deleteMeeting } = require("./delete");
const { updateMeeting } = require("./update");
const { getMeeting } = require("./get");

module.exports = {
  createMeeting,
  deleteMeeting,
  updateMeeting,
  listMeetings,
  getMeeting,
};
