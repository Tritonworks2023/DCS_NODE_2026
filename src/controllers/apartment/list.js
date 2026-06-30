const { apartmentService } = require("../../services/index");
const utils = require("../../utils/index");

const listApartment = async (req, res, next) => {
  try {
    const data = await apartmentService.listApartment(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.APARTMENT_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listApartment };
