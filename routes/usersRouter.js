// routes/usersRouter.js
const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  logout, // ✅ correct import
} = require('../controllers/authController');

router.get("/", function (req, res) {
  res.send("het - users");
});

router.post("/register", registerUser);
router.post("/login", loginUser);

// ✅ Logout route fixed
router.get("/logout", logout); // click → logout + redirect main page

module.exports = router;
