const express = require("express");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true }));

// <-- serve public from project root (since app.js is in src/)
app.use(express.static(path.join(__dirname, "..", "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views")); // if your views are at project root/views

// routes...
app.get("/", (req, res) => res.send("Server is running! Go to /register or /login"));
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));
app.get("/dashboard", (req, res) => {
  // pass sample data if you want, e.g. user name
  res.render("dashboard", { user: { name: "Nishant" } });
});

app.listen(4000, () => console.log("Server running on port 4000"));
