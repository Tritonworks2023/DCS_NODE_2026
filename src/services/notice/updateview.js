const model = require("../../model/index");

const updateViewNotice = async (id, payload) => {
  let data;
  data = await model.noticeModel.findOne({
    _id: id,
    is_read: { $in: [payload.user_id] },
  });
  if (!data) {
    data = await model.noticeModel.updateOne(
      { _id: id },
      { is_read: { $push: payload.user_id } }
    );
  }
  return data;
};
module.exports = { updateViewNotice };
