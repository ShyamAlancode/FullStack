const express = require("express");
const {
  register_user,
  login_user,
  logout_user,
  get_me
} = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", register_user);
router.post("/login", login_user);
router.post("/logout", logout_user);
router.get("/me", protect, get_me);

module.exports = router;
