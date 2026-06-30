const model = require("../../model/index");

const apartmentById = async (id) => {
  const data = await model.apartmentModel.findOne({ _id: id, is_active: true });
  return data;
};
module.exports = { apartmentById };
