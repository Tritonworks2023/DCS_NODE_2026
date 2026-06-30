const { apartmentService } = require("../../services/index");
const utils = require("../../utils/index");

const updateApartment = async (req, res, next) => {
  try {
    const data = await apartmentService.updateApartment(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.APARTMENT_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateApartment };
