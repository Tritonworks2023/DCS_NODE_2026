const { petManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listPets = async (req, res, next) => {
  try {
    const data = await petManagementService.listPets(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.petManagementService,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listPets };
