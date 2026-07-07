const express = require("express");

const router = express.Router();

const {

    bookDemo

} = require("../controllers/demoBookingController");

router.post("/", bookDemo);

module.exports = router;