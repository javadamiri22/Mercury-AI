require("dotenv").config();

const app = require("./app");
const { testConnection } = require("./database/db");

const PORT = process.env.PORT || 3001;

async function start() {
  await testConnection();

  app.listen(PORT, () => {
    console.log("================================");
    console.log("🚀 Mercury AI Started");
    console.log(`🌍 http://localhost:${PORT}`);
    console.log("================================");
  });
}

start();