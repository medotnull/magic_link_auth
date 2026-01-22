const express = require('express');
const authRoutes = require('./routes/authRoutes')
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./db');
connectDB();

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})