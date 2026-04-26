const express = require("express");
const multer = require("multer");
const path = require("path");
const router = express.Router();

const {
  analyzeSkinTypeHandler,
  identifySkinProblemHandler
} = require("../Controllers/SkinController");

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

router.post("/analyze-skin-type", analyzeSkinTypeHandler);
router.post("/identify-skin-problem", upload.single("skinImage"), identifySkinProblemHandler);

module.exports = router;
