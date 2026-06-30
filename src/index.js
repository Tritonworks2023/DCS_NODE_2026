const dotenv = require("dotenv");
// Load environment variables
dotenv.config({});
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const apiRouter = require("./controllers/index");
const fileUpload = require("express-fileupload");
const path = require("path");
// const {
//   runCron,
//   triggerNotificationCron,
//   triggerAttendanceSyncCron,
//   monitorEmailInbox,
// } = require("../src/helper/cron");
const logger = require("morgan");
const xlsx = require("xlsx");
const mongoose = require("mongoose");

// notification queue worker
const { createBullBoard } = require("@bull-board/api");
const { BullMQAdapter } = require("@bull-board/api/bullMQAdapter");
const { ExpressAdapter } = require("@bull-board/express");
const { notificationQueue } = require("./queue/notificationQueue");

// Other required dependencies
const { errorHandler } = require("./middleware/errorHandler");
const model = require("./model/index");
const { sendOTP } = require("./services/auth/login");

// impport redis initialization
// const { initializeRedis } = require("../config/redisConfig");
// initializeRedis();

const app = express();
require("./db/index");

// const serverAdapter = new ExpressAdapter();
// serverAdapter.setBasePath("/admin/queues");

// createBullBoard({
//   queues: [new BullMQAdapter(notificationQueue)],
//   serverAdapter,
// });

// serverAdapter.setBasePath("/admin/queues");
// app.use("/admin/queues", serverAdapter.getRouter());

const corsOption = {
  origin: "*",
};

// Middleware
// app.use(responseMiddleware());
// app.use(cors(corsOption));
app.use(
  cors({
    origin: "*", // Or use "http://localhost:3000" or your React app URL
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(fileUpload());
app.use("/api/upload", express.static(path.join(__dirname, "upload")));
// Body parser setup
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
// app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
app.use(bodyParser.json());
app.use((req, res, next) => {
  const contentType = req.headers["content-type"] || "";

  if (contentType.includes("application/x-www-form-urlencoded")) {
    req.isFormData = true;
  } else if (contentType.includes("application/json")) {
    req.isJson = true;
  } else if (
    contentType.includes("text/plain") ||
    contentType.includes("application/octet-stream")
  ) {
    req.isRaw = true;
  }

  next();
});
app.use(
  express.raw({
    type: ["text/plain", "application/octet-stream"],
    limit: "50mb",
  }),
);

app.use(logger("dev"));

// CORS headers
app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  res.header("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE",
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Access-Control-Allow-Headers, Origin, Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers, X-Access-Token, XKey, Authorization",
  );
  next();
});
// const server = http.createServer(app);
// Routes setup (Add your routes here)

app.use("/api", express.static(path.join(__dirname, "../")));
app.use("/api", express.static(path.join(__dirname, "src/assets")));
app.use("/api", express.static(path.join(__dirname, "userfolder")));
app.use("/api", apiRouter);

//run cron job

// runCron();
// triggerNotificationCron();
// triggerAttendanceSyncCron();
// monitorEmailInbox();

app.get("/", (req, res) => {
  return res.json({ msg: "success" });
});

// auto update

app.get("/api/auto_update", (req, res) => {
  return res.json({
    Status: "Success",
    Message: "Auto update status fetched successfully",
    Data: { is_auto_update: false },
    Code: 200,
  });
});

app.get("/api/updateassetqr", async (req, res) => {
  try {
    const data = await model.assetManagementModel.find();

    if (!data.length) {
      return res.status(404).json({ message: "No assets found" });
    }

    for (const element of data) {
      const qrData = {
        asset_tag: element.asset_tag,
        asset_name: element.asset_name,
      };

      const qr = await qrcodeGenerator1(JSON.stringify(qrData));

      await model.assetManagementModel.updateOne(
        { _id: element._id },
        { $set: { qrcode: qr } },
      );
    }

    return res.json({
      message: "QR codes updated successfully",
      count: data.length,
    });
  } catch (err) {
    console.error("Error updating asset QR codes:", err);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  }
});

// changed new map key
app.get("/apikeyAutoUpdate", function (req, res) {
  try {
    return res.json({
      Status: "Success",
      Message: "API key",
      Data: "AIzaSyBi95tfxjHpOpxtRdzJzbDLpVo8C6UaKas", // dcs maju account
      Code: 200,
    });
  } catch (err) {
    return res.json({
      Status: "Failure",
      Message: "API key",
      Data: "",
      Code: 500,
    });
  }
});

// update flat occupied status
app.get("/flat_occupied", async function (req, res) {
  try {
    const data = await model.userMangemnetModel.find(
      {
        flat_id: { $ne: null },
      },
      { flat_id: 1 },
    );

    // 2️⃣ Push all flat_ids into an array
    const flatIds = data.map((u) => u.flat_id);

    // 3️⃣ Bulk update (example: update all flats in FlatModel to mark as assigned)
    await model.flatManagementModel.updateMany(
      { _id: { $in: flatIds } }, // match all flat_ids
      { $set: { is_occupied: true } }, // field you want to update
    );
    return res.json({
      Status: "Success",
      Message: "API key",
      Data: "", // dcs maju account
      Code: 200,
    });
  } catch (err) {
    return res.json({
      Status: "Failure",
      Message: "API key",
      Data: "",
      Code: 500,
    });
  }
});
//bulk upload
// (async (req, res) => {
//   try {
//     await mongoose.connect("mongodb://localhost:27017/hive");

//     const workbook = xlsx.readFile(
//       "/home/ubuntu/hiveConnectMyNode/src/BLOCKA.xls"
//     );
//     const sheetName1 = workbook.SheetNames[2];
//     console.log("Sheet Name 1:", sheetName1);
//     const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
//       header: "A",
//     });
//     const record = [];
//     data.forEach((el) => {
//       const num = el["B"];
//       const removePrefix = (num) => {
//         // if (num === undefined || num === null) {
//         //   console.log(num);
//         //   return;
//         // }
//         let str = num.toString();
//         if (str.startsWith("60")) {
//           return str.slice(2);
//         }
//         return str;
//       };
//       record.push({
//         community_id: "68cd9480f3a0c6b017d0c898",
//         resident_name: el["A"],
//         password: "12345678",
//         resident_contact_no: removePrefix(num),
//         country_code: "+60",
//         flat_id: "68ca80aa2d1fbd84f6f4a53c",
//         user_type: "6690f6b6bfae2a8bfa88d71e",
//         house_type: "662bd479ce794e1eac8ef487",
//         date_of_moving_in: "2025-09-18T16:00:00.000Z",
//         date_of_moving_out: null,
//         residency_status: null,
//         relation_type: "",
//         is_community_admin: false,
//         is_commitee_member: false,
//         fb_token: "",
//         parking_slot_id: "68861f7e49efef36c78d27dc",
//         terminology_name: "BLOCK A",
//         floor_no: "A-01",
//         flat_no: "A02",
//         user_type_name: "TENANT",
//       });
//     });

//     await model.userMangemnetModel.insertMany(record);
//     console.log("Bulk insert done ✅");
//     // res.json({
//     //   Status: "Success",
//     //   Message: "Bulk upload successful",
//     //   Data: data,
//     //   Code: 200,
//     // });
//   } catch (error) {
//     console.error("Bulk upload error:", error);
//     // res.status(500).json({ error: "Internal Server Error" });
//   }
// })();
//error handler
app.use(errorHandler);

//sendOTP("+917868861313");

//sendOTP("+60163309447");

const http = require("http");
const server = http.createServer(app);
const { Server } = require("socket.io");
const { qrcodeGenerator1 } = require("./utils");

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let userSocketMap = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("register", (userId) => {
    if (!userSocketMap[userId]) {
      userSocketMap[userId] = [];
    }
    userSocketMap[userId].push(socket.id);
    console.log(`Registered ${userId} with socket ${socket.id}`);
  });

  socket.on("private_message", ({ senderId, receiverId, message }) => {
    const receiverSockets = userSocketMap[receiverId] || [];

    const timestamp = new Date().toISOString();
    receiverSockets.forEach((sockId) => {
      io.to(sockId).emit("receive_message", {
        senderId,
        message,
        timestamp,
      });
    });

    const senderSockets = userSocketMap[senderId] || [];
    senderSockets.forEach((sockId) => {
      if (sockId !== socket.id) {
        io.to(sockId).emit("message_sent", {
          receiverId,
          message,
          timestamp,
        });
      }
    });
  });

  socket.on("force_disconnect_user", (targetUserId) => {
    const targetSockets = userSocketMap[targetUserId] || [];

    targetSockets.forEach((sockId) => {
      io.to(sockId).emit("force_disconnect"); // Notify the target user
      io.sockets.sockets.get(sockId)?.disconnect(true); // Forcefully disconnect
    });

    delete userSocketMap[targetUserId]; // Clean up
  });

  socket.on("disconnect", () => {
    for (const userId in userSocketMap) {
      userSocketMap[userId] = userSocketMap[userId].filter(
        (id) => id !== socket.id,
      );

      if (userSocketMap[userId].length === 0) {
        delete userSocketMap[userId];
      }
    }

    console.log("User disconnected:", socket.id);
  });
});

module.exports = app;
