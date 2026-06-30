const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");

const createAmenity = async (req, res, next) => {
  try {
    const data = await amenityservice.createAmenity(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AMENITY_ADDED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createAmenity };
