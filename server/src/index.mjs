import express, { json } from "express";
import cors from "cors";


import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.port || 5002;

app.use(cors());
app.use(json());

