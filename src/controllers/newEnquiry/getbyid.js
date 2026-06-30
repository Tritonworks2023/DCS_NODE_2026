const { newEnquiryService } = require("../../services/index");
const utils = require("../../utils/index");

const getEnquiry = async (req, res, next) => {
  try {
    const data = await newEnquiryService.getEnquiry(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEW_ENQUIRY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getEnquiry };
