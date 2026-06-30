const moment = require("moment");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp"); // <-- Add Sharp

async function compressToTarget(fileBuffer, maxSizeKB) {
  let quality = 50;
  let output = fileBuffer;

  while (quality > 10) {
    output = await sharp(fileBuffer).jpeg({ quality }).toBuffer();
    const sizeKB = output.length / 1024;

    if (sizeKB <= maxSizeKB) {
      return output;
    }

    quality -= 10; // reduce quality more
  }

  return output; // return best possible
}

const fileUpload = async (payload, userFolder) => {
  const baseUrl = process.env.BASE_URL;

  // Validate if files exist
  if (!payload || Object.keys(payload).length === 0) {
    throw new Error("No files were uploaded.");
  }

  const fileKeys = Object.keys(payload);
  const filePath = [];

  for (const key of fileKeys) {
    const file = payload[key];
    const timeDetails = moment().format("YYYY-MM-DD-HH-mm-ss");
    let fullPath;

    // Prepare storage folder
    if (userFolder && userFolder.userFolderPath) {
      fullPath = path.join(
        userFolder.userFolderPath,
        `${timeDetails}_${file.name}`
      );
    } else {
      const uploadDir = path.join(__dirname, "..", "..", "upload");

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      fullPath = path.join(uploadDir, `${timeDetails}_${file.name}`);
    }

    const mimetype = file.mimetype;
    let fileBuffer = file.data;
    let compressedBuffer = fileBuffer;

    // ---------------------------------
    // 🔥 IMAGE COMPRESSION ADDED HERE
    // ---------------------------------
    // if (mimetype === "image/jpeg" || mimetype === "image/jpg") {
    //   try {
    //     fileBuffer = await sharp(file.data)
    //       .jpeg({ quality: 40 })  // Compress to 70% quality
    //       .toBuffer();
    //   } catch (err) {
    //     console.error("Image compression failed:", err);
    //   }
    // }

    if (mimetype === "image/jpeg" || mimetype === "image/jpg") {
      compressedBuffer = await compressToTarget(file.data, 300); // target 300 KB
    }

    // Save file (compressed or original)
    await new Promise((resolve, reject) => {
      fs.writeFile(fullPath, compressedBuffer, (err) => {
        if (err)
          return reject(new Error(`Failed to save file: ${err.message}`));
        resolve();
      });
    });

    // Prepare file path for DB
    if (userFolder && userFolder.userFolderPath) {
      const index = userFolder.userFolderPath.indexOf("userfolder");
      const trimmedPath = userFolder.userFolderPath.substring(
        index + "userfolder".length
      );
      const relativePath = `${trimmedPath}/${timeDetails}_${file.name}`;
      filePath.push(relativePath);
    } else {
      const relativePath = `/upload/${timeDetails}_${file.name}`;
      filePath.push(relativePath);
    }
  }

  return filePath;
};

module.exports = { fileUpload };
