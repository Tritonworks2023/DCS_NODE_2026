const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAmenity = async (req, res, next) => {
  try {
    const data = await amenityservice.deleteAmenity(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AMENITY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAmenity };
