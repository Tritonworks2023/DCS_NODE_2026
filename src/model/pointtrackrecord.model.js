const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const objectId = mongoose.Types.ObjectId;

const pointTrackMapRecordSchema = new mongoose.Schema({
  marked_by: { type: objectId }, // Optional: Add ref if needed
  point_id: { type: objectId, ref: "pointtrack" }, // Optional: Add ref
  community_id: { type: objectId, ref: "community_management" },
  is_marked: { type: String, enum: ["checked", "not checked"], required: true },
  shift: {
    type: String,
    set: (value) => (value ? value.toUpperCase() : value),
  },
  slot: { type: String },
  images: { type: String },
  marked_date: { type: Date, default: Date.now },
  offline_date_time: { type: Date, default: null },
});

pointTrackMapRecordSchema.plugin(timestamps);

module.exports = mongoose.model(
  "point_track_map_record",
  pointTrackMapRecordSchema,
);
