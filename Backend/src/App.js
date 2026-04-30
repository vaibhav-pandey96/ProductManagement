import express from "express";
import cors from "cors";

const app = express();

app.use(cors()); // This cors is a middleware.. 
//This allows us to use axios in our frontend

app.use(express.json());

export default app;