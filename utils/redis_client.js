const Redis = require("ioredis");
require("dotenv").config();

const REDIS_URL = process.env.REDIS_URL;

function createRedis() {
  const client = new Redis(REDIS_URL, {
    maxRetryPerRequest: null,
    enableReadyCheck: true
  });

  client.on("error", (err) => console.log("Redis error:", err.message));
  client.on("connect", () => console.log("Redis connected"));
  client.on("ready", () => console.log("Redis ready"));

  return client;
}

module.exports = { createRedis };
