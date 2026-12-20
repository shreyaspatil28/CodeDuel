import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { notFound } from "./middleware/errorHandler.js";
import { errorHandler } from "./middleware/errorHandler.js";

import router from "./routes/health.routes.js";

const app = express();

app.use(express.json()); //parsing incoming json requests

//CORS should be registered before routes
app.use(cors({  //implementing cors middleware
    origin: env.CLIENT_ORIGIN,
    credentials: true
}));

app.use('/health', router); //'mounting' health router

//404 middleware
app.use(notFound);

//Error handler
app.use(errorHandler);

export default app;