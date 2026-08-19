const db = require("../config/db");

const getAllItemTypes = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                id,
                type_name
            FROM item_types
            ORDER BY type_name
        `);

        res.status(200).json(rows);

    } catch (error) {
        console.error("Error fetching item types:", error);

        res.status(500).json({
            message: "Failed to fetch item types"
        });
    }
};

module.exports = {
    getAllItemTypes
};