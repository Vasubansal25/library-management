import express from "express";
import path from "path";

import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import membershipRoutes from "./routes/membershipRoutes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// ✅ MAIN ROUTE
app.get("/", (req, res) => {
    res.sendFile(path.resolve("public/pages/login.html"));
});

// ✅ ROUTES
app.use("/", authRoutes);
app.use("/", bookRoutes);
app.use("/", transactionRoutes);
app.use("/", membershipRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});