const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getPayments,
  initiatePayment,
} = require("../controllers/paymentController");

router.get("/", auth, getPayments);
router.post("/", auth, initiatePayment);

module.exports = router;
