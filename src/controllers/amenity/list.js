const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");
const BASE_URL = `${process.env.BASE_URL}`;
const listAmenities = async (req, res, next) => {
  try {
    const result = await amenityservice.listAmenities(req.query);
    console.log("result", result);

    if (result[0] && Array.isArray(result[0].data)) {
      result[0].data = result[0].data.map((item) => {
        console.log(item.icon, "== icon path ==");
        if (
          item.icon &&
          !item.icon.startsWith("http://") &&
          !item.icon.startsWith("https://")
        ) {
          return {
            ...item,
            icon: `${BASE_URL}${item.icon.startsWith("/") ? "" : "/"}/api${
              item.icon
            }`,
          };
        }
        return item;
      });
    }

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AMENITY_FETCHED_SUCCESSFULLY,
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAmenities };
