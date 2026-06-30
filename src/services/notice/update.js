const model = require("../../model/index");

const updateNotice = async (id, payload) => {
  const data = await model.noticeModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateNotice };
