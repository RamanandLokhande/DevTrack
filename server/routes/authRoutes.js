const express = require("express");
const { body } = require("express-validator");

const {
  register,
  login,
  getMe,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const { authLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

// Register
router.post(
  "/register",
  authLimiter,
  [
    body("name")
      .isString()
      .bail()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be 2–100 characters"),

    body("email")
      .isString()
      .bail()
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .bail()
      .toLowerCase(),

    body("password")
      .isString()
      .bail()
      .isLength({ min: 8 })
      .withMessage("Password must contain at least 8 characters")
      .bail()
      .custom(
        (value) => Buffer.byteLength(value, "utf8") <= 72
      )
      .withMessage("Password must not exceed 72 bytes"),
  ],
  register
);

// Login
router.post(
  "/login",
  authLimiter,
  [
    body("email")
      .isString()
      .bail()
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .bail()
      .toLowerCase(),

    body("password")
      .isString()
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .bail()
      .custom(
        (value) => Buffer.byteLength(value, "utf8") <= 72
      )
      .withMessage("Password must not exceed 72 bytes"),
  ],
  login
);

// Get current user
router.get("/me", protect, getMe);

module.exports = router;