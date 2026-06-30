const qrcode = require("qrcode");
const { createCanvas, loadImage } = require("canvas");

const qrcodeWithBottomText = async (empId, displayText) => {
  const qrCodeSize = 200;
  const baseTextHeight = 50; // base height for one line of text
  const fontSize = 18;

  try {
    // Generate QR code image
    const qrDataUrl = await qrcode.toDataURL(empId, {
      width: qrCodeSize,
      margin: 2,
    });

    const qrImage = await loadImage(qrDataUrl);

    // Create a canvas with extra space for text
    const canvasHeight = qrCodeSize + baseTextHeight;
    const canvas = createCanvas(qrCodeSize, canvasHeight);
    const ctx = canvas.getContext("2d");

    // Background white
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, qrCodeSize, canvasHeight);

    // Draw QR code
    ctx.drawImage(qrImage, 0, 0, qrCodeSize, qrCodeSize);

    // Adjust font size if text is long
    let adjustedFontSize = fontSize;
    if (displayText.length > 20) adjustedFontSize = 14;
    if (displayText.length > 30) adjustedFontSize = 12;

    ctx.fillStyle = "black";
    ctx.font = `${adjustedFontSize}px Arial`;
    ctx.textAlign = "center";

    // Center text below QR
    const textY = qrCodeSize + adjustedFontSize + 5;
    ctx.fillText(displayText, qrCodeSize / 2, textY);

    // Convert to base64
    const buffer = canvas.toBuffer("image/png");
    const base64Image = buffer.toString("base64");
    const dataUri = `data:image/png;base64,${base64Image}`;

    return dataUri;
  } catch (err) {
    console.error("QR code generation error:", err);
    throw err;
  }
};

const qrcodeGenerator = async (payload) => {
  const options = {
    width: 300,
    height: 300,
    errorCorrectionLevel: "H",
  };
  const code = await qrcode.toDataURL(payload, options);
  return code;
};

const qrcodeGenerator1 = async (payload) => {
  const code = await qrcode.toDataURL(payload);
  return code;
};

const fs = require("fs");
const path = require("path");

const saveBase64AsImage = async (base64String, fileName) => {
  // Remove Base64 prefix if exists
  const base64Data = base64String.replace(/^data:image\/\w+;base64,/, "");

  const buffer = Buffer.from(base64Data, "base64");

  const filePath = path.join(__dirname, "../upload/qr", fileName);

  // Save to local file
  fs.writeFileSync(filePath, buffer);

  // Return public URL (example: using Express static folder)
  return `${process.env.BASE_URL}/api/upload/qr/${fileName}`;
};

module.exports = {
  qrcodeGenerator,
  qrcodeWithBottomText,
  qrcodeGenerator1,
  saveBase64AsImage,
};
