const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const createFlatManagement = async (payload) => {
  let data;
  const existFlatManagement = await model.flatManagementModel.findOne({
    community_id: payload.community_id,
    // terminolgy_no: payload.terminolgy_no,
    flat_no: payload.flat_no,
  });
  if (existFlatManagement) {
    throw new Error(errorMsg.FLAT_ALREADY_REGISTERED);
  } else {
    data = await model.flatManagementModel.create({ ...payload });
  }
  return data;
};
module.exports = { createFlatManagement }; 
