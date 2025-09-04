import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app.ts";

dotenv.config();
const PORT = process.env.PORT || 4000;
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/myapp", {})
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });
