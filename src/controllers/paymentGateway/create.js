const { billplz } = require("../../helper/index");

const createCollectId = async (req, res, next) => {
  try {
    const data = await billplz.createCollectId(req.body);

    return res.json({
      Status: "Success",
      Message: "Collection Created Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createCollectId };
