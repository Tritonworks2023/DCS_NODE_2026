const model = require("../../model/index");

const updateVisitortype = async (id, payload) => {
  const data = await model.visitorTypeModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateVisitortype };
