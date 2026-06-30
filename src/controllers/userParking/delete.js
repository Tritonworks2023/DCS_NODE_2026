const { userParkingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteUserParking = async (req, res, next) => {
  try {
    const data = await userParkingService.unassignParking(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Parking Unassigned Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteUserParking };
