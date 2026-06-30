const model = require("../../model/index");

const deleteLanguage = async (id) => {
  const data = await model.languageModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteLanguage };
