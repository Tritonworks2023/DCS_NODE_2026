const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const webLocationSchema = new mongoose.Schema(
  {
    community_id: {
      type: ObjectId,
      ref: "community_management",
      required: true,
    },
    community_name:{
       type:String
    },
    location:{
      type:String
    },
    qr:{
      type:String
    },
    link:{
      type:String
    },


    is_active: { type: Boolean, default: true },
  },
  { timestamps: true }
);
// voucherAllocationSchema.plugin(timestamps);

mongoose.model("web_location_qr", webLocationSchema);

module.exports = mongoose.model("web_location_qr");
