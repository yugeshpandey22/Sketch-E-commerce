const express = require("express");
const router = express.Router();
const isLoggedin = require("../middlewares/isLoggedIn");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model"); // ✅ sahi import

// ✅ Home page
router.get("/", function (req, res) {
  let error = req.flash("error");
  res.render("index", { error, loggedin: false });
});

// ✅ Shop page
router.get("/shop", isLoggedin, async function (req, res) {
  try {
    let products = await productModel.find();
    let success = req.flash("success");
    res.render("shop", { products, success });
  } catch (err) {
    console.error(err);
    res.render("shop", { products: [], success: [] });
  }
});

// ✅ Cart page
// ✅ Cart page
router.get("/cart", isLoggedin, async function (req, res) {
  try {
    let user = await userModel
      .findOne({ email: req.user.email })
      .populate("cart"); // ✅ ab cart array me products aayenge

    if (!user) {
      return res.render("cart", { products: [] });
    }

    res.render("cart", { products: user.cart });
  } catch (err) {
    console.error(err);
    res.render("cart", { products: [] });
  }
});



// ✅ Add to cart
router.get("/addtocart/:productId", isLoggedin, async function (req, res) {
  try {
    let user = await userModel.findOne({ email: req.user.email });

    if (!user) {
      req.flash("error", "User not found");
      return res.redirect("/shop");
    }

    // ✅ string compare karo
    let alreadyInCart = user.cart.some(
      (p) => p.toString() === req.params.productId
    );

    if (!alreadyInCart) {
      user.cart.push(req.params.productId);
      await user.save();
      req.flash("success", "Added to cart");
    } else {
      req.flash("success", "Already in cart");
    }

    res.redirect("/shop");
  } catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong");
    res.redirect("/shop");
  }
});



module.exports = router;
