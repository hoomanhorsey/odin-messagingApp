// Dependencies & core modules - third-party packages the server relies on
import express from "express";
import cors from "cors";
import session from "express-session";
import passport from "passport";

// Route imports - Routers that handle each group of endpoints
import authRouter from "./src/routes/authRouter.js";
import usersRouter from "./src/routes/usersRouter.js";
import conversationsRouter from "./src/routes/conversationsRouter.js";

// App setup - Creates the Express application
const app = express();

// Middleware - Allows the frontend at localhost:5173 to call this API with cookies

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// Parses JSON request bodies into req.body
app.use(express.json());

// Session startup - Stores login state on the server so users stay logged in between requests
app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));

// Passport initialisation
app.use(passport.initialize());
app.use(passport.session());

// Route mounting - Maps each URL prefix to its router
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/conversations", conversationsRouter);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Messaging app backend in express - listening on port ${PORT}!`);
});
