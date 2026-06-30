const { PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { v4: uuid } = require("uuid");
const { s3Client } = require("../../config/s3config");
const sharp = require("sharp");

const generateUploadUrl = async (fileObj, payload) => {
  try {
    if (!fileObj || !fileObj.files) {
      return { error: "file required" };
    }

    const file = fileObj.files; // { data: <Buffer>, mimetype: "image/png"... }
    const mimetype = file.mimetype;

    let compressedBuffer;
    let outputMime = mimetype;

    // 📌 Compress based on type
    if (mimetype === "image/jpeg" || mimetype === "image/jpg") {
      compressedBuffer = await sharp(file.data)
        .jpeg({ quality: 70 })
        .toBuffer();
    } else if (mimetype === "image/png") {
      compressedBuffer = await sharp(file.data)
        .webp({ quality: 70 })
        .toBuffer();
      outputMime = "image/webp";
    } else {
      return { error: "Unsupported file type (only jpg, jpeg, png allowed)" };
    }

    const ext = outputMime.split("/")[1];
    const key = `${payload?.folder || "images"}/${uuid()}.${ext}`;

    // Upload to S3
    const uploadCmd = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      Body: compressedBuffer,
      ContentType: outputMime,
      // ACL: "public-read",
    });

    await s3Client.send(uploadCmd);

    // Generate Signed GET URL
    const getCmd = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    });

    const signedUrl = await getSignedUrl(s3Client, getCmd, {
      expiresIn: Number(process.env.PRESIGNED_GET_EXPIRY || 3600),
    });

    return {
      success: true,
      key,
      publicUrl: `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`,
      signedUrl,
      expiresIn: Number(process.env.PRESIGNED_GET_EXPIRY || 3600),
    };
  } catch (err) {
    console.error("Upload error:", err);
    return { error: "Upload failed", detail: err.message };
  }
};

// # GET SIGNED URL

const generateSignedGetUrl = async (key) => {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: `images/${key}`,
    });

    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 60 * 15, // 15 minutes (you can change)
    });

    return signedUrl;
  } catch (error) {
    console.error("Error generating signed GET URL:", error);
    throw error;
  }
};

module.exports = { generateUploadUrl, generateSignedGetUrl };
