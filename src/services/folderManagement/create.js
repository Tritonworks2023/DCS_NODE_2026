const model = require("../../model/index");
const fs = require("fs");
const path = require("path");
const { errorMsg } = require("../../utils");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const createFolder = async (payload) => {
  let data;
  const folderPath = path.join(__dirname, "../../userfolder");

  //parent folder create

  const checkParentFolderExist = await fs.existsSync(folderPath);
  if (!checkParentFolderExist) {
    const createParentFolder = await fs.mkdirSync(folderPath, {
      recursive: true,
    });
  }

  // inside parent folder

  const folderPathLink = `${folderPath}/${payload.community_id}/${payload.created_by}/${payload.folder_name}`;

  const checkFolderExist = await fs.existsSync(folderPathLink);
  if (checkFolderExist) {
    throw new Error(errorMsg.FOLDER_ALREADY_EXIST);
  } else {
    const createFolder = await fs.mkdirSync(folderPathLink, {
      recursive: true,
    });
    payload.folder_url = [];
    payload.folder_url.push(folderPathLink);

    data = await model.folderManagementModel.create({
      ...payload,
    });
    return data;
  }
};
module.exports = { createFolder };
