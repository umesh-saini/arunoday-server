import app from "./app";
import http from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";
import SocketService from "./modules/socket/socket.controller";

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "";

const server = http.createServer(app);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    SocketService.initialize(server);

    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });
