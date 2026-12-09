import { Router } from "express";
const authRouter = Router();

import authController from "../controllers/authController.js";
import "../config/passport.js"; // runs passport.use(...) during startup

import passport from "passport";

authRouter.get("/me", (req, res) => {
  console.log("auth check");
});

// A new user sends their displayname, email and password. authController.signup creates the account.
authRouter.post("/signup", authController.signup);

// User sends their email and password. authController.login checks them and starts a session.
// authRouter.post("/login", authController.login);

// authRouter.post("/login", (req, res, next) => {
//   passport.authenticate("local", (err, user, info) => {
//     if (err) return next(err);
//     if (!user)
//       return res.status(401).json({ message: "Invalid email or password" });

//     req.logIn(user, (err) => {
//       if (err) return next(err);
//       return res.json({
//         user: { id: user.id, email: user.email, displayName: user.displayName },
//       });
//     });
//   })(req, res, next);
// });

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

// OLD DEFAULT ROUTE WITH PASSPORT SESS
// authRouter.post(
//   "/login",
//   passport.authenticate("local", {
//     successRedirect: "/", // do these need to be api/auth/login or something
//     failureRedirect: "/", // do these need to be api/auth/login or something
//     failureMessage: true,
//   }),
// );

// A user's session cookie is sent. authController.logout ends the session.
// authRouter.post("/logout", authController.logout);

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
