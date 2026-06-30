const { newEnquiryService } = require("../../services/index");
const utils = require("../../utils/index");

const createEnquiry = async (req, res, next) => {
  try {
    const data = await newEnquiryService.createEnquiry(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEW_ENQUIRY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createEnquiry };
