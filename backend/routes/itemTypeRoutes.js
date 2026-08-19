const express = require("express");

const router = express.Router();

const {
    getAllItemTypes
} = require("../controllers/itemTypeController");

router.get("/", getAllItemTypes);

module.exports = router;