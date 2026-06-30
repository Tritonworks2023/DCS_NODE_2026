const { petManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updatePet = async (req, res, next) => {
  try {
    const data = await petManagementService.updatePet(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PET_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatePet };
