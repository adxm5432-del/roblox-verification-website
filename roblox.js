import express from "express";
import { ROBLOX_CLIENT_ID, ROBLOX_REDIRECT_URI } from "../config.js";

const router = express.Router();

router.get("/", (req, res) => {
    if (!req.session.discord) {
        return res.send("Discord login required.");
    }

    const url =
        `https://authorize.roblox.com/?client_id=${ROBLOX_CLIENT_ID}` +
        `&redirect_uri=${encodeURIComponent(ROBLOX_REDIRECT_URI)}` +
        "&response_type=code";

    res.redirect(url);
});

router.get("/callback", (req, res) => {
    const code = req.query.code;

    req.session.roblox = { code };
    res.redirect("/verify/finalize");
});

export default router;