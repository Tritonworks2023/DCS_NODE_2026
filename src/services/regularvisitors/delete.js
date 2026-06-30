const model = require("../../model/index");

const deleteRegularVisitors = async (id) => {
  const data = await model.regularVisitorsModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteRegularVisitors };
