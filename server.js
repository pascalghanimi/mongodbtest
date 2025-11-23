const express = require("express");
const connectDb = require("./config/db");
require("dotenv").config();
const contactRoutes = require("./routes/contactRoute.js");
const userRoutes = require("./routes/userRoute.js");
const handleError = require("./middleware/errorHandler.js");

connectDb();
const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use("/contacts", contactRoutes);
app.use("/users", userRoutes);
app.use(handleError);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
