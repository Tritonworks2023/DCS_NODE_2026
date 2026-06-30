const { userParkingService } = require("../../services/index");
const utils = require("../../utils/index");

const createUserParking = async (req, res, next) => {
  try {
    const data = await userParkingService.assignParking(req.body);

    return res.json({
      Status: "Success",
      Message: "Parking Assigned Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createUserParking };
