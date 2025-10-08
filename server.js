import express from "express";
import dotenv from "dotenv";
import app from "./src/app.js";
import { initModels } from "./src/models/initModels.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await initModels();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    }catch (error) {
        console.error("Failed to initialize models:", error);
    }
};

startServer();