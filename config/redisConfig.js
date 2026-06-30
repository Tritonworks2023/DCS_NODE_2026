const Redis = require("ioredis");
const redis = new Redis({
  host: "172.18.225.249",
  port: 6379,
  maxRetriesPerRequest: null,
  // enableReadyCheck: true,
  reconnectOnError: (err) => {
    console.error("⚠️ Redis reconnect triggered due to:", err.message);
    return true;
  },
});

const initializeRedis = async () => {
  await redis
    .ping()
    .then((res) => {
      console.log("Redis response:", res);
      // redis.quit();
    })
    .catch((err) => {
      console.error("Redis connection failed:", err.message);
    });
};

module.exports = { redis, initializeRedis };
