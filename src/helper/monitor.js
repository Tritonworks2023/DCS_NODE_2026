// monitor.js
const pm2 = require("pm2");
const axios = require("axios");

const API_URL = "https://hiveconnect.my/api/auto_update";
const APP_NAME = "www";

async function checkServerHealth() {
  try {
    console.log("========checkServerHealthcheckServerHealth============");
    const response = await axios.get(API_URL, { timeout: 20000 });
    // console.log(response, "======================response");
    const isHealthy = response.data.Code === 200;
    console.log("========isHealthy==SERVeR==========", isHealthy);
    if (!isHealthy) {
      console.error("Server API is not healthy. Reloading the process.");
      pm2.reload(APP_NAME, (err) => {
        if (err) {
          console.error("Error reloading the process:", err);
        } else {
          console.log("Server reloaded due to API health issues.");
        }
      });
    }
  } catch (error) {
    console.log("Error checking server health:", error);
    console.log("Error serveeeeeeeeeeeeeeeeeee:", error.message);
    pm2.reload(APP_NAME, (err) => {
      if (err) {
        console.log("Error reloading the process:", err);
      } else {
        console.log("Server reloaded due to API health issues.");
      }
    });
  }
}

setInterval(checkServerHealth, 100000); // 40 Sec

// Initial health checks
checkServerHealth();
