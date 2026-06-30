const model = require("../../model/index");

const deleteNotice = async (id) => {
  const data = await model.noticeModel.deleteOne({ _id: id });
  return data;
};
module.exports = { deleteNotice };
