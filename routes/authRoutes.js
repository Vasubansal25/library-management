import express from "express";
import fs from "fs";

const router = express.Router();

// LOGIN
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    let users = JSON.parse(fs.readFileSync("./data/users.json"));

    let user = users.find(
        (u) => u.username === username && u.password === password
    );

    if (user) {
        res.json({ success: true, role: user.role });
    } else {
        res.json({ success: false });
    }
});

export default router;