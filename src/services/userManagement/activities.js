const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const getActvities = async (payload) => {
  const billsData = await model.billModel
    .find(
      {
        user_id: new ObjectId(payload.user_id),
        is_read: false,
      },
      {},
      { sort: { createdAt: -1 } }
    )
    .populate("bill_type_id");

  const recentNotice = await model.noticeModel.find(
    {
      community_id: new ObjectId(payload.communityId),
      view_to: { $in: [new ObjectId(payload.user_type)] },
      is_read: { $nin: [new ObjectId(payload.user_id)] },
    },
    {},
    { sort: { createdAt: -1 } }
  );

  const recentAdvertisement = await model.advertisementModel.find(
    {
      community_id: new ObjectId(payload.communityId),
      is_read: { $nin: [new ObjectId(payload.user_id)] },
    },
    {},
    { sort: { createdAt: -1 } }
  );

  return {
    recentBills: billsData,
    recentNotices: recentNotice,
    recentAds: recentAdvertisement,
  };
};

module.exports = { getActvities };
