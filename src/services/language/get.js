const model = require("../../model/index");

const getLanguage = async (id) => {
  const data = await model.languageModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getLanguage };
