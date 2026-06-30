const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const fs = require("fs");

const listFilesInsideFolder = async (query) => {
  const data = await fs.readdirSync(query);
  return data;
};
module.exports = { listFilesInsideFolder };
