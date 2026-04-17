import express from "express";
import fs from "fs";

const router = express.Router();

// GET BOOKS
router.get("/books", (req, res) => {
    let books = JSON.parse(fs.readFileSync("./data/books.json"));
    res.json(books);
});

// ADD BOOK
router.post("/addBook", (req, res) => {
    let books = JSON.parse(fs.readFileSync("./data/books.json"));

    books.push(req.body);

    fs.writeFileSync("./data/books.json", JSON.stringify(books, null, 2));

    res.json({ success: true });
});

// UPDATE BOOK
router.post("/updateBook", (req, res) => {
    let books = JSON.parse(fs.readFileSync("./data/books.json"));

    books = books.map((b) => {
        if (b.name === req.body.name) {
            b.author = req.body.author;
        }
        return b;
    });

    fs.writeFileSync("./data/books.json", JSON.stringify(books, null, 2));

    res.json({ success: true });
});

export default router;