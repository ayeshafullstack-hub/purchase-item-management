const errorHandler = (err, req, res, next) => {
    console.error("ERROR:", err);

    // MySQL duplicate entry
    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            message: "Duplicate record already exists"
        });
    }

    // MySQL foreign key error
    if (
        err.code === "ER_NO_REFERENCED_ROW_2" ||
        err.code === "ER_ROW_IS_REFERENCED_2"
    ) {
        return res.status(400).json({
            message: "Invalid related record"
        });
    }

    // Invalid JSON
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: "Invalid JSON request"
        });
    }

    // Default server error
    res.status(500).json({
        message: "Internal server error"
    });
};

module.exports = errorHandler;