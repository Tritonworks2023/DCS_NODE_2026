const model = require("../../model/index");

const updateimportantContact = async (id, payload) => {
  const data = await model.importantcontact.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateimportantContact };
