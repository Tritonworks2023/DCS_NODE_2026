const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

/*const updateUser = async (req, res, next) => {
  try {
	  console.log("UserReqParams",req.param.id)
    console.log("UserReqBody",req.body);

    // const data = await userManagementService.updateUser(req.params.id);
    const data = await userManagementService.updateUser(req.params.id, req.body);
    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_UPDATED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error,"==========error========")
next(error);
  }
};*/
const updateUser = async (req, res, next) => {
  try {
    let reqBodyUpdate;

    // Check if body is a buffer (for raw data)
    if (Buffer.isBuffer(req.body)) {
      console.log("Raw ReqBodyBuffer", req.body);
      reqBodyUpdate = JSON.parse(req.body.toString());
    }
    // Check if body is form data
    else if (req.body && typeof req.body === "object") {
      console.log("Form Data ReqBody", req.body);
      reqBodyUpdate = req.body; // Assuming it's already parsed by express.urlencoded
    } else {
      throw new Error("Unsupported data format");
    }

    console.log("Parsed ReqBody", reqBodyUpdate);

    const data = await userManagementService.updateUser(
      req.params.id,
      reqBodyUpdate
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_UPDATED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { updateUser };
