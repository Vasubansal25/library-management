import express from "express";
import fs from "fs";

const router = express.Router();

// ADD MEMBERSHIP
router.post("/addMembership", (req, res) => {
    let data = JSON.parse(fs.readFileSync("./data/memberships.json"));

    data.push({
        id: Date.now(),
        ...req.body,
        status: "active"
    });

    fs.writeFileSync("./data/memberships.json", JSON.stringify(data, null, 2));

    res.json({ success: true });
});

// UPDATE MEMBERSHIP
router.post("/updateMembership", (req, res) => {
    let data = JSON.parse(fs.readFileSync("./data/memberships.json"));

    data = data.map((m) => {
        if (m.id == req.body.id) {
            if (req.body.action === "cancel") {
                m.status = "cancelled";
            } else {
                m.duration = "extended";
            }
        }
        return m;
    });

    fs.writeFileSync("./data/memberships.json", JSON.stringify(data, null, 2));

    res.json({ success: true });
});

export default router;