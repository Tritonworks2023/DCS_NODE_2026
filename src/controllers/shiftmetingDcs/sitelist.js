const { shiftmeetingDcsService } = require("../../services/index");
const utils = require("../../utils/index");

const sitelistbyuser = async (req, res, next) => {
  async.waterfall([
    function (waterfallCallback) {
      shiftmeetingDcsService.sitelistsbyuserid(
        req.body,
        req.query,
        req.loggedUser,
        function (err, result) {
          if (err) {
            req.log.error(
              {
                error: err,
              },
              "Error while getting available users by mobiles"
            );
            return res.json(utils.errors["500"]);
          }
          waterfallCallback(null, result);
        }
      );
    },
    function (mydata, waterfallCallback) {
      return res.json(
        _.merge(
          {
            data: mydata,
          },
          utils.errors["200"]
        )
      );
    },
  ]);
};
module.exports = { sitelistbyuser };
