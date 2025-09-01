const dbService = require("../services/dbService");
const multer = require("multer");
const path = require("path");

// Configure multer for .db files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname) !== ".db") {
      return cb(new Error("Only .db files are allowed!"));
    }
    cb(null, true);
  }
}).single("file"); // the form field name will be "file"

exports.uploadDb = (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Save path in service for later use
    dbService.setDbPath(req.file.path);

    return res.json({ message: "Database uploaded successfully!" });
  });
};

exports.getSchema = async (req, res) => {
  try {
    const tables = await dbService.getTables();
    res.json({ tables });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
