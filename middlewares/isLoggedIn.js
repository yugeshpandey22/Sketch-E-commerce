const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");

module.exports = async function (req, res, next) {
    if (!req.cookies || !req.cookies.token) { // ✅ req.cookie → req.cookies
        req.flash("error", "you need to login first");
        return res.redirect("/"); // ✅ res,redirect → res.redirect
    }

    try {
        let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY); // ✅ JWT_KEy → JWT_KEY
        let user = await userModel
            .findOne({ email: decoded.email })
            .select("-password");
        req.user = user;
        next();
    } catch (err) {
        req.flash("error", "something went wrong "); // ✅ erro → error
        res.redirect('/');
    }
};
