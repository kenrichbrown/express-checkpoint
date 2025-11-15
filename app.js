const express = require("express");
const app = express();
const path = require("path");

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Custom middleware: check working hours
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours(); // 0-23

  // Working hours: Monday (1) to Friday (5), 9 to 17
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // allow request
  } else {
    res.send(
      "<h1>Sorry, we are only available Monday to Friday, 9AM to 5PM.</h1>"
    );
  }
});

// Routes
app.get("/", (req, res) => {
  res.render("home", { title: "Home" });
});

app.get("/services", (req, res) => {
  res.render("services", { title: "Our Services" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact Us" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
