import express from "express";
import cors from "cors";
import errorHandler from "./middlewares/errorHandler.ts";
import routers from "./routes/index.ts";

const app = express();
app.get("/api/skils", (req: any, res) => {
  res.send("API is running to late");
});
app.use(cors());
app.use(express.json());
app.use("/api", routers);
app.use(errorHandler);

export default app;
