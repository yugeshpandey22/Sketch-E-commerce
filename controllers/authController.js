// controllers/authController.js
const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateToken");

// ✅ Register
const registerUser = async function (req, res) {
  try {
    let { email, password, fullname } = req.body;

    let user = await userModel.findOne({ email });
    if (user) return res.status(401).send("You already have an account, please login");

    bcrypt.genSalt(10, function (err, salt) {
      if (err) return res.send(err.message);

      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);

        let user = await userModel.create({
          email,
          password: hash,
          fullname,
        });

        let token = generateToken(user);

        // ✅ Cookie set
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 24 * 60 * 60 * 1000, // 1 day
        });

        res.send("User created successfully");
      });
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
};

// ✅ Login → redirect to /shop
const loginUser = async function (req, res) {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) return res.send("Email or password incorrect");

  bcrypt.compare(password, user.password, function (err, result) {
    if (err) return res.send(err.message);

    if (result) {
      let token = generateToken(user);

      // ✅ Cookie set
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000,
      });

      return res.redirect("/shop");
    } else {
      res.send("Email or password incorrect");
    }
  });
};

// ✅ Logout → clear cookie + main page redirect
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });

  if (req.session) {
    req.session.destroy(() => {
      res.redirect("/"); // ✅ main page
    });
  } else {
    res.redirect("/"); // ✅ main page
  }
};

module.exports = { registerUser, loginUser, logout };
