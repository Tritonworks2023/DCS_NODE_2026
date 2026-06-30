const moment = require("moment");

const generateSlots = async (start, end, time, format, count) => {
  var startTime = moment(start, "HH:mm");
  var endTime = moment(end, "HH:mm");

  if (endTime.isBefore(startTime) || endTime.isSame(startTime)) {
    endTime.add(1, "day");
  }

  var timeStops = [];

  while (startTime <= endTime) {
    timeStops.push({
      slot_time: new moment(startTime).format("HH:mm"),
      person_count: count
    });
    startTime.add(time, format);
  }
  return timeStops;
};

module.exports = { generateSlots };
