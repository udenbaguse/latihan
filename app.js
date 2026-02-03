import express from "express";
import hbs from "hbs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// View engine
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));
hbs.registerPartials(path.join(__dirname, "src/views/partials"));

// Middleware
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

// Routes
import homeRoutes from "./src/routes/home.js";
import projectRoutes from "./src/routes/projects.js";
import contactRoutes from "./src/routes/contact.js";

app.use("/", homeRoutes);
app.use("/projects", projectRoutes);
app.use("/contact", contactRoutes);

// Helpers
hbs.registerHelper("formatDate", function (date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
});

hbs.registerHelper("join", function (array) {
  return array && array.join ? array.join(" ") : "";
});

hbs.registerHelper("json", function (context) {
  return JSON.stringify(context);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
