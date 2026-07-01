import dotenv from "dotenv";
dotenv.config({quiet: true});

import express from "express";
import connectDB from "./util/util.js";
import userRouter from "./router/router.js";

const server = express();

server.use(express.json());
const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || "localhost";

server.get("/", (req, res) => {
  res.send("The server is up and running");
});

server.use("/note", userRouter);

server.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}/`);

    connectDB().catch((error) => {
        console.error("Database connection failed:", error.message);
    });
}); 
