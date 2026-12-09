import { Router } from "express";
const authRouter = Router();

import authController from "../controllers/authController.js";
import "../config/passport.js"; // runs passport.use(...) during startup

import passport from "passport";

authRouter.get("/me", (req, res) => {
  console.log("auth check");

  if (!req.isAuthenticated() || !req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  return res.json({
    user: {
      id: req.user.id,
      email: req.user.email,
      displayName: req.user.displayName,
    },
  });
});

// A new user sends their displayname, email and password. authController.signup creates the account.
authRouter.post("/signup", authController.signup);

//Initial login route without any handling
authRouter.post(
  "/login",
  passport.authenticate("local"),

  (req, res) => {
    res.json({
      user: {
        id: req.user.id,
        email: req.user.email,
        displayName: req.user.displayName,
      },
    });
  },
);

authRouter.post("/logout", (req, res, next) => {
  console.log("Hit /api/auth/logout! Current user:", req.user);

  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.status(200).json({ message: "Logged out" }); // Sends 200 OK instead of 302
    });
  });
});

export default authRouter;
