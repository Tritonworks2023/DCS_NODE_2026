const { languageService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteLanguage = async (req, res, next) => {
  try {
    const data = await languageService.deleteLanguage(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteLanguage };
