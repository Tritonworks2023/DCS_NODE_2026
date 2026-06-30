const express = require("express");
const router = express.Router();

const MeetingMinute = require("../../model/minutesmeeting.model");
const { default: mongoose } = require("mongoose");

router.post("/create", async (req, res) => {
  console.log("req", req.body);
  try {
    console.log(313);
    // Step 1: Count existing meetings
    const count = await MeetingMinute.countDocuments();
    console.log("count", count);

    // Step 2: Generate meeting_no like "meet0001"
    const meeting_no = `meet${String(count + 1).padStart(4, "0")}`;
    console.log("meeting_no", meeting_no);
    const data = await MeetingMinute.create({
      ...req.body,
      meeting_no,
    });
    return res.json({
      Status: "Success",
      Message: "Minutes meeting Created Successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
    res.status(400).json({ error: err.message });
  }
});

router.post("/pdf", async (req, res) => {
  try {
  } catch (error) {}
});

// router.get("/minutes", async (req, res) => {
//   const minutes = await MeetingMinute.find();
//   return res.json({
//     Status: "Success",
//     Message: "Minutes meeting Created Successfully",
//     Data: saved,
//     Code: 200,
//   });
// });

// router.get("/minutes/:id", async (req, res) => {
//   const minute = await MeetingMinute.findById(req.params.id);
//   res.json(minute);
// });

// router.put("/minutes/:id", async (req, res) => {
//   const updated = await MeetingMinute.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );
//   res.json(updated);
// });
// router.delete("/minutes/:id", async (req, res) => {
//   await MeetingMinute.findByIdAndDelete(req.params.id);
//   res.json({ message: "Deleted successfully" });
// });

module.exports = router;
