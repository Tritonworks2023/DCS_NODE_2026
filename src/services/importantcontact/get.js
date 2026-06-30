const model = require("../../model/index");

const getimportantContact = async (id) => {
  const data = await model.importantcontact.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getimportantContact };
