const { apartmentService } = require("../../services/index");
const utils = require("../../utils/index");

const createApartment = async (req, res, next) => {
  try {
    const data = await apartmentService.createApartment(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.APARTMENT_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createApartment };
