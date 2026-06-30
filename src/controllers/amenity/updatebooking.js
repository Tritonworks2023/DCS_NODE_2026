const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");

const updateBooking = async (req, res, next) => {
  try {
    const data = await amenityservice.updateBooking(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: "Booking Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateBooking };
