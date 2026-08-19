const db = require("../config/db");

const createPurchase = async (req, res) => {
    const { purchaseDate, items } = req.body;

    // Validate purchase date
    if (!purchaseDate) {
        return res.status(400).json({
            message: "Purchase date is required"
        });
    }

    // Validate items
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            message: "At least one item is required"
        });
    }

    // Validate individual items
    for (const item of items) {
        if (!item.name || item.name.trim() === "") {
            return res.status(400).json({
                message: "Item name is required"
            });
        }

        if (!item.itemTypeId) {
            return res.status(400).json({
                message: "Item type is required"
            });
        }

        if (typeof item.stockAvailable !== "boolean") {
            return res.status(400).json({
                message: "stockAvailable must be true or false"
            });
        }
    }

    let connection;

    try {
        // Get connection from pool
        connection = await db.getConnection();

        // Start transaction
        await connection.beginTransaction();

        // 1. Create purchase
        const [purchaseResult] = await connection.query(
            `
            INSERT INTO purchases (purchase_date)
            VALUES (?)
            `,
            [purchaseDate]
        );

        const purchaseId = purchaseResult.insertId;

        // 2. Create items
        for (const item of items) {
            await connection.query(
                `
                INSERT INTO items
                (
                    purchase_id,
                    name,
                    item_type_id,
                    purchase_date,
                    stock_available
                )
                VALUES (?, ?, ?, ?, ?)
                `,
                [
                    purchaseId,
                    item.name.trim(),
                    item.itemTypeId,
                    purchaseDate,
                    item.stockAvailable ? 1 : 0
                ]
            );
        }

        // 3. Commit transaction
        await connection.commit();

        // 4. Send success response
        res.status(201).json({
            message: "Purchase created successfully",
            purchaseId: purchaseId,
            itemsCreated: items.length
        });

    } catch (error) {

        // Rollback transaction if anything fails
        if (connection) {
            await connection.rollback();
        }

        console.error("Error creating purchase:", error);

        res.status(500).json({
            message: "Failed to create purchase"
        });

    } finally {

        // Always release connection back to pool
        if (connection) {
            connection.release();
        }
    }
};

module.exports = {
    createPurchase
};