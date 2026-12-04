const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const { seedAdmin } = require("./scripts/seedAdmin");

dotenv.config();

const app = express();

app.use(
    cors({
        origin: process.env.LOCAL_SERVER,
        credentials: true,
    }),
);
app.use(express.json());
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/uploads", express.static("uploads"));
app.use(bodyParser.json({ limit: "10mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "10mb" }));
app.use(helmet());

mongoose
    .connect(process.env.LOCAL_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error("MongoDB Connection Error:", err));

const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const userRoutes = require("./routes/user");
const uploadRoutes = require("./routes/upload");
const visualizationRoutes = require("./routes/visualizations");

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/visualizations", visualizationRoutes);

seedAdmin();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server Running On http://localhost:${PORT}`);
});
