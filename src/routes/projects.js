import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import {
  listPage,
  projectsJson,
  detailPage,
  createProject,
  deleteProjectController,
  updateProjectController,
} from "../controllers/ProjectController.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, "../../public/uploads");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + file.originalname.replace(/\s+/g, "-");
    cb(null, unique);
  },
});

const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 } });

const router = express.Router();

// Render projects page
router.get("/", listPage);
// JSON endpoint
router.get("/data", projectsJson);
// Create (multipart with optional image)
router.post("/", upload.single("image"), createProject);
// Update (allow image replace)
router.put("/:id", upload.single("image"), updateProjectController);
// Delete
router.delete("/:id", deleteProjectController);
// Detail page
router.get("/details/:id", detailPage);

export default router;
