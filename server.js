const mongoose = require("mongoose");
const app = require("./app");

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
