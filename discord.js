import express from "express";
import fetch from "node-fetch";
import { CLIENT_ID, CLIENT_SECRET, REDIRECT_URI_DISCORD } from "../config.js";

const router = express.Router();

// Redirect user to Discord OAuth
router.get("/", (req, res) => {
    const url =
        `https://discord.com/oauth2/authorize?response_type=code` +
        `&client_id=${CLIENT_ID}` +
        `&scope=identify%20guilds` +
        `&redirect_uri=${encodeURIComponent(REDIRECT_URI_DISCORD)}`;

    res.redirect(url);
});

// Handle OAuth callback
router.get("/callback", async (req, res) => {
    const code = req.query.code;

    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            client_id: CLIENT_ID,
            client_secret: CLIENT_SECRET,
            grant_type: "authorization_code",
            code: code,
            redirect_uri: REDIRECT_URI_DISCORD
        })
    });

    const tokenData = await tokenResponse.json();

    const userRes = await fetch("https://discord.com/api/users/@me", {
        headers: { Authorization: `${tokenData.token_type} ${tokenData.access_token}` }
    });

    const userData = await userRes.json();
    req.session.discord = userData;

    res.redirect("/auth/roblox");
});

export default router;