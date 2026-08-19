const express = require("express");

const router = express.Router();

const {
    createPurchase
} = require("../controllers/purchaseController");

const {
    validatePurchase
} = require("../middleware/validation");

router.post(
    "/",
    validatePurchase,
    createPurchase
);

module.exports = router;