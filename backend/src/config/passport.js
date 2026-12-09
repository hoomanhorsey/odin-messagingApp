console.log("Passport config loaded");

import passport from "passport";

import { Strategy as LocalStrategy } from "passport-local";

import authRepository from "../repositories/authRepository.js";

import bcrypt from "bcryptjs";

passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await authRepository.findUser(email);

        if (!user) {
          return done(null, false, { message: "Invalid email or password" });
        }
        const match = await bcrypt.compare(password, user.passwordHash);

        if (!match) {
          // passwords do not match!
          return done(null, false, { message: "Invalid email or password" });
        }
        return done(null, {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
        });
      } catch (err) {
        return done(err);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await authRepository.findUserById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});
