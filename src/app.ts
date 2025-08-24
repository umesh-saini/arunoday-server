import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import routes from "./router";
import { errorHandlerMiddleWare } from "./middlewares";

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api", routes);

// Register the error-handling middleware at the end
app.use(errorHandlerMiddleWare);

export default app;
