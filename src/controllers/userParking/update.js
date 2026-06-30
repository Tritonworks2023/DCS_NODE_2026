const { userParkingService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAssignedParking = async (req, res, next) => {
  try {
    const data = await userParkingService.updateAssignedParking(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Parking Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAssignedParking };
