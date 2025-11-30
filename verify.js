import express from "express";
import fs from "fs";

const router = express.Router();

router.get("/finalize", (req, res) => {
    if (!req.session.discord || !req.session.roblox) {
        return res.send("Missing authentication.");
    }

    const discordUser = req.session.discord;
    const robloxData = req.session.roblox;

    const db = JSON.parse(fs.readFileSync("./database.json"));
    db[discordUser.id] = {
        discord: discordUser,
        roblox: robloxData
    };

    fs.writeFileSync("./database.json", JSON.stringify(db, null, 2));

    res.send("Verification complete! You may close this tab.");
});

export default router;