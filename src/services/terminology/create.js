const model = require("../../model/index");

const createTerminology = async (payload) => {
  // Check if terminology_name already exists
  const exists = await model.terminologyModel.findOne({
    terminology_name: payload.terminology_name,
    is_active: true, // optional if you have soft delete logic
  });

  if (exists) {
    return "Terminology name already exists";
  
  }

  // If not exists, create
  const data = await model.terminologyModel.create({ ...payload });
  return data;
};

module.exports = { createTerminology };
