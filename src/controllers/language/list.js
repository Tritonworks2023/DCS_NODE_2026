const { languageService } = require("../../services/index");
const utils = require("../../utils/index");

const listLanguage = async (req, res, next) => {
  try {
    const data = await languageService.listLanguage(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listLanguage };
