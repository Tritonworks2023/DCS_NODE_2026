const model = require("../../model/index");

const createReading = async (data) => {
  try {
    const bulkData = [];
    const skipped = [];

    for (const payload of data) {
      // Ensure numeric conversion for current reading
      payload.current = Number(payload.current);

      // 🧩 Check for duplicate record
      const duplicate = await model.waterMeterReadingModel.findOne({
        property_no: payload.property_no,
        year: payload.year,
        month: payload.month,
        type: payload.type,
        is_active: true,
      });

      if (duplicate) {
        skipped.push({
          property_no: payload.property_no,
          year: payload.year,
          month: payload.month,
          type: payload.type,
          message: "Duplicate record skipped",
        });
        continue; // Skip this record
      }

      // 1️⃣ Get the last record for this property
      const getLastRecord = await model.waterMeterReadingModel
        .findOne({
          property_no: payload.property_no,
          year: payload.year,
          is_active: true,
        })
        .sort({ createdAt: -1 })
        .limit(1);

      // 2️⃣ Get lowest and highest readings
      const result = await model.waterMeterReadingModel.aggregate([
        {
          $match: {
            property_no: payload.property_no,
            is_active: true,
          },
        },
        {
          $addFields: {
            current_num: { $toDouble: "$current_reading" },
          },
        },
        {
          $group: {
            _id: "$property_no",
            lowest: { $min: "$current_num" },
            highest: { $max: "$current_num" },
          },
        },
      ]);

      const lowestReading = result[0]?.lowest || 0;
      const highestReading = result[0]?.highest || 0;

      // 3️⃣ Determine previous reading
      if (getLastRecord) {
        payload.previous = Number(getLastRecord.current);
      } else {
        payload.previous = 0;
      }

      // 4️⃣ Compute consumption
      payload.consumed = payload.current - payload.previous;

      // 5️⃣ Compute average based on last 3 records
      const lastReadings = await model.waterMeterReadingModel
        .find({ property_no: payload.property_no, is_active: true })
        .sort({ createdAt: -1 })
        .limit(3)
        .select("consumed");

      if (lastReadings.length > 0) {
        const total = lastReadings.reduce(
          (sum, r) => sum + (r.consumed || 0),
          0
        );
        payload.average = Math.round(total / lastReadings.length);
      } else {
        payload.average = payload.consumed;
      }

      // 6️⃣ Set low/high
      payload.low = Math.round(lowestReading);
      payload.high = Math.round(highestReading);

      // 7️⃣ Add to bulk array
      bulkData.push(payload);
    }

    // 8️⃣ Insert all non-duplicates
    const insertedReadings = await model.waterMeterReadingModel.insertMany(
      bulkData
    );

    return {
      insertedCount: insertedReadings.length,
      skippedCount: skipped.length,
      inserted: insertedReadings,
      skipped,
    };
  } catch (error) {
    console.error("❌ Error creating readings:", error);
    throw error;
  }
};


module.exports = { createReading };
