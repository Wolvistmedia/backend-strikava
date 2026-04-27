const express = require("express");
const router = express.Router();

const controller = require("../controllers/inquiry.controller");

const { body } = require("express-validator");

// Validation 
const validateInquiry = [
  body("name").notEmpty().withMessage("Name is required"),

  body("mobile")
    .optional({ values: "falsy" })
    .matches(/^\d{10,15}$/)
    .withMessage("Mobile must be 10 to 15 digits"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),

  body("message")
    .notEmpty()
    .withMessage("Message is required"),

  body("type")
    .isIn(["contact", "consultation"])
    .withMessage("Invalid type"),
];

router.post("/", validateInquiry, controller.createInquiry);


module.exports = router;