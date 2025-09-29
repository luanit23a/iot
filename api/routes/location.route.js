const express = require("express");
const router = express.Router();
const locationController = require("../controller/location.controller");

// GET tất cả location
router.get("/", locationController.getLocations);

// POST thêm location
router.post("/", locationController.createLocation);

module.exports = router;
