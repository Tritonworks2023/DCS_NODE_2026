const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;
const advertisementSchema = new mongoose.Schema({
  community_id: { type: ObjectId, required: true },
  title: { type: String },
  description: { type: String },
  ad_type: { type: String, enum: ["Personal", "Community"] },
  image: [{ url: { type: String }, target_url: { type: String } }],
  additional_information: [
    {
      name: { type: String },
      contact_type: { type: String },
      contact_value: { type: String },
    },
  ],
  posted_by: { type: ObjectId, ref: "user", required: true },
  comments: [
    { user_id: { type: ObjectId, ref: "user" }, comment: { type: String } },
  ],
  likes: { type: Number, default: 0 },
  comments_count: { type: Number, default: 0 },
  is_read: [mongoose.Schema.Types.ObjectId],
  is_active: { type: Boolean, default: true },
});
advertisementSchema.plugin(timestamps);

mongoose.model("advertisement", advertisementSchema);

module.exports = mongoose.model("advertisement");
