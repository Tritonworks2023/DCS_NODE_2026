const { newEnquiryService } = require("../../services/index");
const utils = require("../../utils/index");

const listEnquiry = async (req, res, next) => {
  try {
    const data = await newEnquiryService.listEnquiry(req.query);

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
module.exports = { listEnquiry };
