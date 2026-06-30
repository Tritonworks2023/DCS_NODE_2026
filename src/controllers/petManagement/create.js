const { petManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createPet = async (req, res, next) => {
  try {
    const data = await petManagementService.createPet(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PET_ADDED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPet };
