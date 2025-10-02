const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { check, validationResult } = require("express-validator");
const {
  register,
  login,
  getProfile,
  updateProfile,
  logout,
} = require("../controllers/authController");

router.post(
  "/register",
  [
    check("email", "Please include a valid email").isEmail(),
    check("password", "Password min length 6").isLength({ min: 6 }),
    check("firstName", "First name required").notEmpty(),
    check("lastName", "Last name required").notEmpty(),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    register(req, res);
  }
);

router.post(
  "/login",
  [
    check("email", "Please include a valid email").isEmail(),
    check("password", "Password required").exists(),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    login(req, res);
  }
);

// Protected routes below
router.get("/profile", auth, getProfile);

router.put("/profile", auth, updateProfile);

router.post("/logout", auth, logout);

module.exports = router;
