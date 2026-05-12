const express = require("express");
const cors = require("cors");
const db = require("./db");
const aiRoutes = require("./routes/aiRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRoutes);
app.use("/api/appointments", appointmentRoutes);

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("MediConnect Backend Running 🚀");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});