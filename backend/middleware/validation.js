const validatePurchase = (req, res, next) => {
    const { purchaseDate, items } = req.body;

    // Validate purchase date
    if (!purchaseDate) {
        return res.status(400).json({
            message: "Purchase date is required"
        });
    }

    // Validate date format
    const date = new Date(purchaseDate);

    if (isNaN(date.getTime())) {
        return res.status(400).json({
            message: "Invalid purchase date"
        });
    }

    // Validate items array
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            message: "At least one item is required"
        });
    }

    // Validate each item
    for (const item of items) {

        if (
            typeof item.name !== "string" ||
            item.name.trim() === ""
        ) {
            return res.status(400).json({
                message: "Item name is required"
            });
        }

        if (item.name.trim().length > 100) {
            return res.status(400).json({
                message: "Item name must not exceed 100 characters"
            });
        }

        if (
            item.itemTypeId === undefined ||
            item.itemTypeId === null ||
            !Number.isInteger(Number(item.itemTypeId)) ||
            Number(item.itemTypeId) <= 0
        ) {
            return res.status(400).json({
                message: "Valid item type is required"
            });
        }

        if (typeof item.stockAvailable !== "boolean") {
            return res.status(400).json({
                message: "stockAvailable must be true or false"
            });
        }
    }

    next();
};


const validateItemUpdate = (req, res, next) => {
    const {
        name,
        itemTypeId,
        purchaseDate,
        stockAvailable
    } = req.body;

    if (
        typeof name !== "string" ||
        name.trim() === ""
    ) {
        return res.status(400).json({
            message: "Item name is required"
        });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({
            message: "Item name must not exceed 100 characters"
        });
    }

    if (
        itemTypeId === undefined ||
        itemTypeId === null ||
        !Number.isInteger(Number(itemTypeId)) ||
        Number(itemTypeId) <= 0
    ) {
        return res.status(400).json({
            message: "Valid item type is required"
        });
    }

    if (!purchaseDate) {
        return res.status(400).json({
            message: "Purchase date is required"
        });
    }

    const date = new Date(purchaseDate);

    if (isNaN(date.getTime())) {
        return res.status(400).json({
            message: "Invalid purchase date"
        });
    }

    if (typeof stockAvailable !== "boolean") {
        return res.status(400).json({
            message: "stockAvailable must be true or false"
        });
    }

    next();
};


const validateId = (req, res, next) => {
    const { id } = req.params;

    if (!id || !/^\d+$/.test(id) || Number(id) <= 0) {
        return res.status(400).json({
            message: "Invalid item ID"
        });
    }

    next();
};


module.exports = {
    validatePurchase,
    validateItemUpdate,
    validateId
};