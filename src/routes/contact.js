import express from "express";
import {
  contactPage,
  submitContact,
} from "../controllers/contactController.js";
const router = express.Router();

router.get("/", contactPage);
router.post("/", submitContact);

export default router;
