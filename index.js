const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const express = require("express");

const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT || 8000;
const cookie = require("cookie-parser");
const routes = require("./Routes/index");
const errorHandler = require("./middleware/ErrorHandler");
const session = require("express-session");
const passport = require("passport");
const cors = require("cors");
app.use(express.json());
app.use(cookie());
app.use(
  cors({
    origin:"http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);
app.get("/api", (req, res) => {
  res.status(200).json({ message: "Get method" });
});


app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 3600000,
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use("/api", routes);
app.use("/uploads", express.static("uploads"));
app.use(errorHandler);

mongoose
  .connect(process.env.MONGODB)
  .then(() => {
    console.log("DB connected successfull");
  })
  .catch((error) => {
    console.log("Error in db connection:", error.name);
    console.log(
      "Error details:",
      error.message.replace(process.env.MONGODB, "[REDACTED]")
    );
  });

  app.listen(PORT, () => {
  console.log("Server is running in the Port", PORT);
});