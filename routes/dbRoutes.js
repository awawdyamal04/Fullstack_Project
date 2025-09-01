const express = require("express");
const router = express.Router();
const dbController = require("../controllers/dbController");

// Upload file (.db)
router.post("/api/db/upload", dbController.uploadDb);

// Get schema (tables in uploaded DB)
router.get("/api/db/schema", dbController.getSchema);

module.exports = router;
