const { generateSlots } = require("../../helper");
const model = require("../../model/index");
const moment = require("moment");

const createSlot = async (payload) => {
  const slotTime = await generateSlots(
    payload.startTime,
    payload.endTime,
    payload.time,
    payload.format,
    payload.person_count
  );
  payload.available_calendar = slotTime;
  const data = await model.amenitySlotsSheduleModel.create({ ...payload });

  // get dates

  const currentDate = moment();
  const endDate = moment().add(payload.days - 1, "days");

  function getDates(startDate, endDate) {
    let dates = [];
    let currentDate = moment(startDate);
    while (currentDate <= endDate) {
      dates.push(moment(currentDate).format("YYYY-MM-DD"));
      currentDate = moment(currentDate).add(1, "days");
    }
    return dates;
  }

  const slotDates = getDates(currentDate, endDate);

  for (const iterator of slotDates) {
    const createAvailabilitySchedule =
      await model.amenityAvailabilityModel.create({
        community_id: payload.community_id,
        amenity_id: payload.amenity_id,
        date: iterator,
        slot_timing: slotTime,
      });
  }

  return data;
};
module.exports = { createSlot };
