const fs = require("fs");
const { errorMsg } = require("../../utils");
const path = require("path");

/* 
const deleteFile = async (payload) => {
  const directoryName = path.join(__dirname);
  const isExist = fs.existsSync(
    `${path.join(__dirname).split("src")[0]}/${payload.path}`
  );
  if (!isExist) {
    throw new Error(errorMsg.NO_FILE_FOUND_TO_DELETE);
  } else {
    const isDeleted = fs.unlinkSync(
      `${path.join(__dirname).split("src")[0]}/${payload.path}`
    );
    return isDeleted;
  }
};
*/
const deleteFile = async (payload) => {
  try {
    console.log("Payload received for deletion:", payload);

    // Ensure payload contains a valid path
    if (!payload || !payload.path) {
      throw new Error(errorMsg.INVALID_PAYLOAD);
    }

    // Resolve the absolute path of the file
    const baseDir = path.join(__dirname, "..", ".."); // Adjust base directory as needed
    const filePath = path.join(baseDir, payload.path);

    console.log("Resolved file path:", filePath);

    // Check if the file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(errorMsg.NO_FILE_FOUND_TO_DELETE);
    }

    // Delete the file
    fs.unlinkSync(filePath);

    console.log("File deleted successfully:", filePath);
    return { success: true };
  } catch (error) {
    console.error("Error while deleting file:", error.message);
    throw error;
  }
};

module.exports = { deleteFile };
