const express = require("express");
const path = require("path");

const pageRoutes = require("./routes/pageRoutes");

const app = express();
app.use(express.json());
const session = require("express-session");

app.use(session({
  secret: "finassist_secret",
  resave: false,
  saveUninitialized: true
}));


// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

// Routes
app.use("/", pageRoutes);

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🔥 Server running at http://localhost:${PORT}`);
});

const chitRoutes = require("./routes/chitRoutes");

app.use("/", chitRoutes);

const loanRoutes = require("./routes/loanRoutes");
app.use("/", loanRoutes);

const foremanRoutes = require("./routes/foremanRoutes");
app.use("/", foremanRoutes);