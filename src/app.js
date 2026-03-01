import express from "express";
import dotenv from "dotenv";
import userRoutes from "./modules/users/interface/userRoutes.js";
import errorHandler from "./core/middleware/errorHandler.js";

dotenv.config();

const app = express();
export default app;

app.use(express.json());

app.use("/api/users", userRoutes);

import healthRoute from "./core/http/healthRoutes.js";
app.use(healthRoute);

app.use(errorHandler);
