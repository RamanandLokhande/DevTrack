const express = require("express");
const { body } = require("express-validator");

const {
  register,
  login,
  getMe,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").isString().bail().trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be 2–100 characters"),

    body("email").isEmail()
      .withMessage("Enter a valid email")
      .bail().trim().toLowerCase(),

    body("password").isString().bail()
      .isLength({ min: 8 })
      .withMessage("Password must contain at least 8 characters")
      .bail().custom(value => Buffer.byteLength(value, "utf8") <= 72)
      .withMessage("Password must not exceed 72 bytes"),
  ],
  register
);

router.post(
  "/login",
  [
    body("email").isEmail().bail().trim().toLowerCase(),
    body("password").isString().bail().notEmpty(),
  ],
  login
);

router.get("/me", protect, getMe);

module.exports = router;