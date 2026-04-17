import express from "express";
import fs from "fs";

const router = express.Router();

// ISSUE BOOK
router.post("/issueBook", (req, res) => {
    let data = JSON.parse(fs.readFileSync("./data/transactions.json"));

    data.push(req.body);

    fs.writeFileSync("./data/transactions.json", JSON.stringify(data, null, 2));

    res.json({ success: true });
});

// GET TRANSACTIONS
router.get("/transactions", (req, res) => {
    let data = JSON.parse(fs.readFileSync("./data/transactions.json"));
    res.json(data);
});

// RETURN BOOK
router.post("/returnBook", (req, res) => {
    let data = JSON.parse(fs.readFileSync("./data/transactions.json"));

    data = data.map((t) => {
        if (t.book === req.body.book && !t.returned) {
            t.returned = true;
        }
        return t;
    });

    fs.writeFileSync("./data/transactions.json", JSON.stringify(data, null, 2));

    res.json({ success: true });
});

export default router;