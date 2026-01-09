import app from "./app.js";
import { env } from "./config/env.js";
import { sequelize } from "./config/sequelize.js";

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error("DB connection failed", error);
    process.exit(1);
  }
}

startServer();
