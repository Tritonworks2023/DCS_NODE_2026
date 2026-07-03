// const { Queue } = require("bullmq");
// const { redis } = require("../../config/redisConfig");

// const notificationQueue = new Queue("notificationQueue", {
//   connection: redis,
// });

// async function enqueueNotification(user, title, description, image, type) {
//   await notificationQueue.add(
//     "sendPush",
//     {
//       token: user.fb_token,
//       title,
//       body: description,
//       imageUrl: image,
//       type,
//     },
//     { removeOnComplete: true, removeOnFail: true, ttl: 600000 }
//   );
// }

// module.exports = { enqueueNotification, notificationQueue };
