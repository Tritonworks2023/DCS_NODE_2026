const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");

const listSlots = async (req, res, next) => {
  try {
    const data = await amenityservice.listSlots(req.query,req.loggedUser);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AMENITY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSlots };
