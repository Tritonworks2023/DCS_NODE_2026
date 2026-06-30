const model = require("../../model/index");
const utils = require("../../utils/index");

const createAmenity = async (payload) => {
  if (payload.booking_configuration) {
    const perDay = await utils.convertToSeconds(
      payload.booking_configuration.max_time_per_day
    );
    const perWeek = await utils.convertToSeconds(
      payload.booking_configuration.max_time_per_week
    );
    const lapseTime = await utils.convertToSeconds(
      payload.booking_configuration.lapse_time
    );
    payload.booking_configuration.max_time_per_day = perDay;
    payload.booking_configuration.max_time_per_week = perWeek;
    payload.booking_configuration.lapse_time = lapseTime;
  }

  const data = await model.amenitiesModel.create({ ...payload });
  return data;
};
module.exports = { createAmenity };
