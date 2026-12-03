require("dotenv").config();
const connectDB = require("./src/config/database");
const app = require("./src/app");
const port = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`server is running on: http://localhost:${port}`);
    });
  } catch (error) {
    console.error("failed to start: ", error.message);
    process.exit(1);
  }
}

start();
