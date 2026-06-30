const { billplz } = require("../../helper/index");

const createBill = async (req, res, next) => {
  try {
    const data = await billplz.createBill(req.body);

    return res.json({
      Status: "Success",
      Message: "Bill Created Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createBill };
