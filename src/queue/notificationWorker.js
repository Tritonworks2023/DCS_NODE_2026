const { Worker } = require("bullmq");
const { admin } = require("../../config/firebase");
const { redis } = require("../../config/redisConfig");

console.log("NOTIFICATION WORKER STARTED....");

const worker = new Worker(
  "notificationQueue",
  async (job) => {
    const { token, title, body, imageUrl, type } = job.data;

    const message = {
      notification: { title, body, image: imageUrl },
      data: {
        type: type || "", // ✅ custom data payload
      },
      token,
    };

    try {
      await admin.messaging().send(message);
      console.log("✅ Sent push to:", token);
    } catch (error) {
      console.error("❌ Push failed:", error.message);
    }
  },
  {
    connection: redis,
    concurrency: 20, // send 20 notifications at a time
  }
);

worker.on("completed", (job) => {
  console.log(`🎯 Job completed: ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.error(`💥 Job failed ${job.id}:`, err.message);
});
