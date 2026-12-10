
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const errormiddleware = require("./middleware/errormiddlewarehandling");
const limiter = require("./middleware/ratelimitmiddleware");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

connectDB();


const allowedOrigins = [
    "http://localhost:5173",
    "https://mern-navy-ten.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

app.use(express.json());

app.use("/api/users", limiter, userRoutes);
app.use("/api/users", limiter, authRoutes);
app.use("/api/tasks", limiter, taskRoutes);
app.use(errormiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
