const model = require("../../model/index");
const utils = require("../../utils/index");

const listStore = async (req, res, next) => {
  try {
    const data = await model.flatManagementModel.find({
      flat_no: {
        $in: [
          "PLAYPEN",
          "PRESTO-STORE",
          "REST MAJU",
          "RK-1-G-01",
          "RK-1-G-02",
          "RK-1-G-03",
          "RK-1-G-04",
          "RL-STORE",
          "SPA - ATC",
          "SPLASH",
        ],
      },
      is_active: true,
    });

    return res.json({
      Status: "Success",
      Message: "Shop List fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listStore };
