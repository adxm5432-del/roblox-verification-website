import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";

import discordAuthRouter from "./routes/discord.js";
import robloxAuthRouter from "./routes/roblox.js";
import verifyRouter from "./routes/verify.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || "supersecret",
    resave: false,
    saveUninitialized: true
}));

// ROUTES
app.use("/auth/discord", discordAuthRouter);
app.use("/auth/roblox", robloxAuthRouter);
app.use("/verify", verifyRouter);

// HOME
app.get("/", (req, res) => {
    res.send("Verification server is running.");
});

// RENDER PORT
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Server running on port", port);
});