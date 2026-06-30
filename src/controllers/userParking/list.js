const { userParkingService } = require("../../services/index");
const utils = require("../../utils/index");

const listAssignedParking = async (req, res, next) => {
  try {
    const data = await userParkingService.listAssignedParking(req.query);

    return res.json({
      Status: "Success",
      Message: "Assigned Parking Retrieved Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAssignedParking };
