const { languageService } = require("../../services/index");
const utils = require("../../utils/index");

const creatLanguage = async (req, res, next) => {
  try {
    const data = await languageService.creatLanguage(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { creatLanguage };
