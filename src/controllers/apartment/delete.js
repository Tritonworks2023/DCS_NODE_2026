const { apartmentService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteApartment = async (req, res, next) => {
  try {
    const data = await apartmentService.deleteApartment(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.APARTMENT_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteApartment };
