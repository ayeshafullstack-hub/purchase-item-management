const express = require("express");

const router = express.Router();

const {
    getAllItems,
    updateItem,
    deleteItem
} = require("../controllers/itemController");

const {
    validateItemUpdate,
    validateId
} = require("../middleware/validation");

router.get("/", getAllItems);

router.put(
    "/:id",
    validateId,
    validateItemUpdate,
    updateItem
);

router.delete(
    "/:id",
    validateId,
    deleteItem
);

module.exports = router;