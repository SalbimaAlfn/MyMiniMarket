require("dotenv").config();

const app = require("./app");
const { checkDatabaseConnection } = require("./config/database");

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  let databaseStatus = "disconnected";

  try {
    await checkDatabaseConnection();
    databaseStatus = "connected";
    console.log("Koneksi MySQL berhasil.");
  } catch (error) {
    console.error("Koneksi MySQL belum tersedia. Server tetap dijalankan dengan data demo.");
    console.error({
      code: error.code || null,
      message: error.message || "Unknown error",
      address: error.address || null,
      port: error.port || null,
    });
  }

  app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
    console.log(`Status database: ${databaseStatus}`);
  });
}

startServer();
