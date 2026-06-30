const model = require("../../model/index");

const creatLanguage = async (payload) => {
  const data = await model.languageModel.create({ ...payload });
  return data;
};
module.exports = { creatLanguage };
