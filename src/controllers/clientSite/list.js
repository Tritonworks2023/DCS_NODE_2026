const mongoose = require("mongoose");
const clientSiteModel = require("../../model/clientSite.model");
const ObjectId = mongoose.Types.ObjectId;

const sitelist = async (req, res, next) => {
  try {
    const id = req.query.community_id;
    console.log("req.params", req.params);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        Status: "Error",
        Message: "Invalid community_id format",
        Code: 400,
      });
    }

    const communityObjectId = new ObjectId(id);
    console.log("communityObjectId", communityObjectId);

    const data = await clientSiteModel.find({
      community_id: communityObjectId,
    });
    console.log("data", data);

    return res.json({
      Status: "Success",
      Message: "Site list gets successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
  }
};

module.exports = { sitelist };
