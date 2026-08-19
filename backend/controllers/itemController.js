const db = require("../config/db");

const getAllItems = async (req, res, next) => {
    try {
        const [rows] = await db.query(`
            SELECT
                i.id,
                i.purchase_id,
                i.name,
                it.type_name,
                DATE_FORMAT(i.purchase_date, '%Y-%m-%d') AS purchase_date,
                i.stock_available
            FROM items i
            JOIN item_types it
                ON i.item_type_id = it.id
            ORDER BY i.id DESC
        `);

        res.status(200).json(rows);

    } catch (error) {
        next(error);
    }
};


const updateItem = async (req, res) => {
    const { id } = req.params;

    const {
        name,
        itemTypeId,
        purchaseDate,
        stockAvailable
    } = req.body;

    try {
        // 1. Validate item ID
        if (!id || isNaN(id)) {
            return res.status(400).json({
                message: "Invalid item ID"
            });
        }

        // 2. Validate required fields
        if (!name || name.trim() === "") {
            return res.status(400).json({
                message: "Item name is required"
            });
        }

        if (!itemTypeId) {
            return res.status(400).json({
                message: "Item type is required"
            });
        }

        if (!purchaseDate) {
            return res.status(400).json({
                message: "Purchase date is required"
            });
        }

        if (typeof stockAvailable !== "boolean") {
            return res.status(400).json({
                message: "stockAvailable must be true or false"
            });
        }

        // 3. Check if item exists
        const [existingItem] = await db.query(
            `
            SELECT id
            FROM items
            WHERE id = ?
            `,
            [id]
        );

        if (existingItem.length === 0) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        // 4. Check if item type exists
        const [existingType] = await db.query(
            `
            SELECT id
            FROM item_types
            WHERE id = ?
            `,
            [itemTypeId]
        );

        if (existingType.length === 0) {
            return res.status(400).json({
                message: "Invalid item type"
            });
        }

        // 5. Update item
        const [result] = await db.query(
            `
            UPDATE items
            SET
                name = ?,
                item_type_id = ?,
                purchase_date = ?,
                stock_available = ?
            WHERE id = ?
            `,
            [
                name.trim(),
                itemTypeId,
                purchaseDate,
                stockAvailable ? 1 : 0,
                id
            ]
        );

        // 6. Return success
        res.status(200).json({
            message: "Item updated successfully",
            itemId: Number(id)
        });

    } catch (error) {
        console.error("Error updating item:", error);

        res.status(500).json({
            message: "Failed to update item"
        });
    }
};

const deleteItem = async (req, res) => {
    const { id } = req.params;

    try {
        // 1. Validate item ID
        if (!id || isNaN(id)) {
            return res.status(400).json({
                message: "Invalid item ID"
            });
        }

        // 2. Check whether item exists
        const [existingItem] = await db.query(
            `
            SELECT id
            FROM items
            WHERE id = ?
            `,
            [id]
        );

        if (existingItem.length === 0) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        // 3. Delete item
        await db.query(
            `
            DELETE FROM items
            WHERE id = ?
            `,
            [id]
        );

        // 4. Return success
        res.status(200).json({
            message: "Item deleted successfully",
            itemId: Number(id)
        });

    } catch (error) {
        console.error("Error deleting item:", error);

        res.status(500).json({
            message: "Failed to delete item"
        });
    }
};

module.exports = {
    getAllItems,
    updateItem,
    deleteItem
};