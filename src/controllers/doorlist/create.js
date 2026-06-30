
const { createUser } = require("../../helper/doorAccess");
const utils = require("../../utils/index");

const createDoorUser = async (req, res, next) => {
  try {
    const data = await createUser(req.body);

    return res.json({
      Status: "Success",
      Message: "Checklist Title Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createDoorUser };
