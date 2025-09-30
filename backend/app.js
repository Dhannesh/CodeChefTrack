import express from "express";
import cors from "cors";
import morgan from "morgan";
import { dbConnect } from "./dbConnect.js";
import "dotenv/config";
import scoreRoute from "./routes/scoreRoute.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await dbConnect(process.env.MONGO_URI);
    console.log("Database is connected...");
    app.listen(PORT, () => {
      console.log("Server is running on ", PORT);
    });
  } catch (error) {
    console.log(error);
  }
})();

app.get("/", (req, res) => {
  res.send("Hello from backend");
});
app.use(scoreRoute);

export default app;
