const moment = require("moment");

const convertToSeconds = async (input) => {
  const [value, unit] = input.split(" "); // e.g. ["2", "min"]
  return moment.duration(parseFloat(value), unit).asSeconds();
};

module.exports = { convertToSeconds };
