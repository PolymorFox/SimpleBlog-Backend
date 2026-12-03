import express from "express";
import { Request, Response } from "express";
import process from "node:process";
import { userRoutes } from "./routes/user.js";

const app = express();

// Express middleware for parsing json input
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  //TODO: Verify health status from db status
  return res.status(200).send("Online");
});

// Mount all routes at necessary route base urls
app.use("/api/user", userRoutes);

// Start port should be defined via an environment variable, default port 3000
const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Starting server on port ${port}`);
});
