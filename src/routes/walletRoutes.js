const express = require("express");
const { getBalance, addMoney, transferMoney } = require("../controllers/walletController");

const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/balance", protect, getBalance);

router.post("/add", protect, addMoney);

router.post("/transfer", protect, transferMoney);



module.exports = router;
