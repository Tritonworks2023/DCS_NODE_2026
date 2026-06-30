const { newEnquiryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteEnquiry = async (req, res, next) => {
  try {
    const data = await newEnquiryService.deleteEnquiry(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEW_ENQUIRY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteEnquiry };
