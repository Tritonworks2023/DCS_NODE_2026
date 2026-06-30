const { newEnquiryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateEnquiry = async (req, res, next) => {
  try {
    const data = await newEnquiryService.updateEnquiry(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEW_ENQUIRY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateEnquiry };
