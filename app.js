const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

//Middlewares
app.use(cors());      
app.use(express.json());    

// Routes
app.use("/students", studentRoutes);

module.exports = app;
