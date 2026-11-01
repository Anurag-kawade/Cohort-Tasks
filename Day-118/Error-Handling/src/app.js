import express from "express";
import authRouter from "./routes/auth.routes.js";
import handleError from "./middleware/error.middleware.js";

const app = express();

app.use("/api/auth", authRouter);
app.use(express.json());

app.use(handleError);
// ye error ka middleware humesha file ke last mai use hota hai ; humesha ise file ke last mai use krna

export default app;
