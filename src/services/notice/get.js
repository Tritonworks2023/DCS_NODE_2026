const model = require("../../model/index");

const getNotice = async (id) => {
  const data = await model.noticeModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getNotice };
