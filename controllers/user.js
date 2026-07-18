const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const { wrapAsync } = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");


module.exports.reenderSignup=(req, res) => {
  res.render("users/signup.ejs");
}

module.exports.usersignupdone=async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({ username, email });
      let registeredUser = await User.register(newUser, password);
      console.log(registeredUser);
      req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "Successfully signed up! Welcome to BYS!");
        res.redirect("/listings");
      });
      
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/signup");
    }
  }

module.exports.renderLogin=(req, res) => {
  res.render("users/login.ejs");
}

module.exports.afterLogin=async (req, res) => {
    req.flash("success", "welcome to BYS");
    let reurl=res.locals.redirectUrl || "/listings"
    res.redirect(reurl);
  }

module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","you are logged out")
        res.redirect("/listings");
    })
}