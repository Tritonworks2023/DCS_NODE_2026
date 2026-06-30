const { userStoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createStory = async (req, res, next) => {
  try {
    const data = await userStoryService.createStory(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.STORY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createStory };
