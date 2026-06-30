const model = require("../../model/index");

const submitChangeAddress = async (payload) => {
  const getPmoDesignation = await model.employeeDesignationModel.findOne({
    designation: "FRONTDESK EXECUTIVE",
  });
  payload.assigned_to = getPmoDesignation._id;
  const data = await model.changeAddressFormModel.create({ ...payload });
  return data;
};
module.exports = { submitChangeAddress };
