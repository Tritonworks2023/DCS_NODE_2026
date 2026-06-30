const model = require("../../model/index");

const updateLanguage = async (id, payload) => {
  const data = await model.languageModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateLanguage };
