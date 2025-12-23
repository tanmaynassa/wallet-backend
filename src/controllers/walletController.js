const User = require("../models/User");
const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");


const getBalance = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ userId: req.user._id });

    if (!wallet) {
      return res.status(404).json({ message: "Wallet not found" });
    }

    return res.status(200).json({
      balance: wallet.balance,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// const Transaction = require("../models/Transaction");

const addMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const wallet = await Wallet.findOne({ userId: req.user._id });

    wallet.balance += amount;
    await wallet.save();

    await Transaction.create({
      userId: req.user._id,
      type: "CREDIT",
      amount,
    });

    return res.status(200).json({
      message: "Money added successfully",
      balance: wallet.balance,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const transferMoney = async (req, res) => {
  try {
    const { toUserEmail, amount } = req.body;

    if (!toUserEmail || !amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const senderWallet = await Wallet.findOne({ userId: req.user._id });
    if (senderWallet.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    const receiver = await User.findOne({ email: toUserEmail });
    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    const receiverWallet = await Wallet.findOne({ userId: receiver._id });

    senderWallet.balance -= amount;
    receiverWallet.balance += amount;

    await senderWallet.save();
    await receiverWallet.save();

    await Transaction.create({
      userId: req.user._id,
      type: "DEBIT",
      amount,
      reference: toUserEmail,
    });

    await Transaction.create({
      userId: receiver._id,
      type: "CREDIT",
      amount,
      reference: req.user._id.toString(),
    });

    return res.status(200).json({
      message: "Transfer successful",
      balance: senderWallet.balance,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};



module.exports = { getBalance, addMoney, transferMoney };


