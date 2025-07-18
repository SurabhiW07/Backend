const express = require("express");
const router = express.Router();

const userRoutes = require("../Routes/UserRoute");
// const cartRoutes = require("../Routes/CartRoutes");
const productRoutes = require("../Routes/ProductRoutes");
// const orderRoutes = require("../Routes/OrderRoutes");
// const ratingRoutes = require("../Routes/RatingRoutes");
// const authRoutes = require("../Routes/AuthRoutes");
 const {auth} = require("../middleware/Auth");

// router.use("/auth", authRoutes);
router.use("/users", userRoutes);
//  router.use("/carts", auth, cartRoutes);
router.use("/products", productRoutes);
// router.use("/orders", auth, orderRoutes);
// router.use("/ratings", ratingRoutes);

module.exports = router;