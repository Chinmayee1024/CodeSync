
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, "config.env")
});

const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;

const connectDB = require("./src/db/conn");

const feedbackRoutes = require("./src/routes/feedbackRoutes");
const authRoutes = require("./src/routes/authRoutes");

app.use(cors());
app.use(express.json());

app.use("/api", feedbackRoutes);
app.use("/", authRoutes);

const consoleURL = (req, res, next) => {
    console.log(`User at URL: localhost:${PORT}${req.url}`);
    next();
};

// app.get("/", consoleURL, (req, res) => {
//     res.send("Hello world");
// });
app.get("/", (req, res) => res.send("hello Welcome to CodeSync"));
app.get("*", consoleURL, (req, res) => {
    res.send(
        `<center><h1>404</h1><h3>The Page you are Looking for is Not Found</h3></center>`
    );
});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
