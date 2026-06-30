const { shiftmeetingDcsService } = require("../../services/index");
const utils = require("../../utils/index");
async = require("async");

const addmapuserlist = async (req, res, next) => {
  try {
    const data = await shiftmeetingDcsService.addmapuserlistweb(req.body);

    return res.json({
      Status: "Success",
      Message: "Map User List Added Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { addmapuserlist };
