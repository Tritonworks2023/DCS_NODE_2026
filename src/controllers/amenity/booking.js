const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");

const createBooking = async (req, res, next) => {
  try {
    const data = await amenityservice.createBooking(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AMENITY_BOOKED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createBooking };
