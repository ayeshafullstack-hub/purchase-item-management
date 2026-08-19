const API_URL = "http://localhost:5000/api";

const itemForm = document.getElementById("itemForm");
const itemsContainer = document.getElementById("itemsContainer");
const itemsTableBody = document.getElementById("itemsTableBody");
const addItemButton = document.getElementById("addItemButton");


// ------------------------------------
// Error message helper
// ------------------------------------

async function getErrorMessage(response) {
    try {
        const data = await response.json();

        return data.message || "Something went wrong";

    } catch {
        return "Something went wrong";
    }
}


// ------------------------------------
// UI message helpers
// ------------------------------------

function showError(message) {
    alert(message);
}


function showSuccess(message) {
    alert(message);
}


// ------------------------------------
// Store item types
// ------------------------------------

let itemTypes = [];


// ------------------------------------
// Load item types
// ------------------------------------

async function loadItemTypes() {

    try {

        const response =
            await fetch(`${API_URL}/item-types`);


        if (!response.ok) {

            throw new Error(
                await getErrorMessage(response)
            );
        }


        itemTypes =
            await response.json();


        updateTypeDropdowns();


    } catch (error) {

        console.error(
            "Error loading item types:",
            error
        );

        showError(
            "Unable to load item types. Please try again."
        );
    }
}


// ------------------------------------
// Update all type dropdowns
// ------------------------------------

function updateTypeDropdowns() {

    const dropdowns =
        document.querySelectorAll(".item-type");


    dropdowns.forEach(dropdown => {

        const currentValue =
            dropdown.value;


        dropdown.innerHTML = `
            <option value="">
                Select type
            </option>
        `;


        itemTypes.forEach(type => {

            const option =
                document.createElement("option");


            option.value =
                type.id;


            option.textContent =
                type.type_name;


            dropdown.appendChild(option);

        });


        dropdown.value =
            currentValue;

    });
}


// ------------------------------------
// Create item row
// ------------------------------------

function createItemRow() {

    const itemRow =
        document.createElement("div");


    itemRow.className =
        "item-row";


    itemRow.innerHTML = `
        <div class="form-group">

            <label>Item Name</label>

            <input
                type="text"
                class="item-name"
                placeholder="Enter item name"
                required
            >

        </div>


        <div class="form-group">

            <label>Item Type</label>

            <select
                class="item-type"
                required
            >

                <option value="">
                    Select type
                </option>

            </select>

        </div>


        <div class="form-group stock-group">

            <label>

                <input
                    type="checkbox"
                    class="stock-available"
                    checked
                >

                Stock Available

            </label>

        </div>
    `;


    itemsContainer.appendChild(itemRow);


    updateTypeDropdowns();
}


// ------------------------------------
// Add another item
// ------------------------------------

addItemButton.addEventListener(
    "click",
    () => {

        createItemRow();

    }
);


// ------------------------------------
// Create purchase
// ------------------------------------

async function createPurchase() {

    const savePurchaseButton =
        itemForm.querySelector(
            'button[type="submit"]'
        );


    const purchaseDate =
        document.getElementById(
            "purchaseDate"
        ).value;


    // --------------------------------
    // Validate purchase date
    // --------------------------------

    if (!purchaseDate) {

        showError(
            "Please select a purchase date."
        );

        return;
    }


    // --------------------------------
    // Get item rows
    // --------------------------------

    const rows =
        document.querySelectorAll(
            ".item-row"
        );


    if (rows.length === 0) {

        showError(
            "Please add at least one item."
        );

        return;
    }


    const items = [];


    // --------------------------------
    // Validate items
    // --------------------------------

    for (const row of rows) {

        const name =
            row.querySelector(
                ".item-name"
            ).value.trim();


        const itemTypeId =
            Number(
                row.querySelector(
                    ".item-type"
                ).value
            );


        const stockAvailable =
            row.querySelector(
                ".stock-available"
            ).checked;


        // Item name
        if (!name) {

            showError(
                "Item name is required."
            );

            return;
        }


        // Item name length
        if (name.length > 100) {

            showError(
                "Item name must not exceed 100 characters."
            );

            return;
        }


        // Item type
        if (
            !itemTypeId ||
            itemTypeId <= 0
        ) {

            showError(
                "Please select an item type."
            );

            return;
        }


        items.push({

            name,

            itemTypeId,

            stockAvailable

        });
    }


    // --------------------------------
    // Request data
    // --------------------------------

    const purchaseData = {

        purchaseDate,

        items

    };


    // --------------------------------
    // Disable submit button
    // --------------------------------

    savePurchaseButton.disabled = true;


    try {

        const response =
            await fetch(
                `${API_URL}/purchases`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            purchaseData
                        )
                }
            );


        if (!response.ok) {

            throw new Error(
                await getErrorMessage(
                    response
                )
            );
        }


        const result =
            await response.json();


        showSuccess(
            "Purchase created successfully."
        );


        itemForm.reset();


        await loadItems();


    } catch (error) {

        console.error(
            "Error creating purchase:",
            error
        );


        showError(
            error.message ===
                "Something went wrong"
                ? "Unable to create purchase. Please try again."
                : error.message
        );


    } finally {

        savePurchaseButton.disabled =
            false;
    }
}


// ------------------------------------
// Submit purchase form
// ------------------------------------

itemForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        await createPurchase();

    }
);


// ------------------------------------
// Load items
// ------------------------------------

async function loadItems() {

    try {

        const response =
            await fetch(
                `${API_URL}/items`
            );


        if (!response.ok) {

            throw new Error(
                await getErrorMessage(
                    response
                )
            );
        }


        const items =
            await response.json();


        renderItems(items);


    } catch (error) {

        console.error(
            "Error loading items:",
            error
        );


        itemsTableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    Unable to load items.
                    Please try again.
                </td>
            </tr>
        `;
    }
}


// ------------------------------------
// Render items
// ------------------------------------

function renderItems(items) {

    if (items.length === 0) {

        itemsTableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    No items available.
                </td>
            </tr>
        `;

        return;
    }


    itemsTableBody.innerHTML = "";


    items.forEach(item => {

        const row =
            document.createElement("tr");


        const stockText =
            item.stock_available
                ? "Available"
                : "Out of Stock";


        const stockClass =
            item.stock_available
                ? "stock-yes"
                : "stock-no";


        row.innerHTML = `
            <td>${item.id}</td>

            <td>${item.purchase_id}</td>

            <td>${item.name}</td>

            <td>${item.type_name}</td>

            <td>
                ${formatDate(
                    item.purchase_date
                )}
            </td>

            <td class="${stockClass}">
                ${stockText}
            </td>

            <td>

                <button
                    class="action-button edit-button"
                    onclick="updateItem(${item.id})"
                >
                    Edit
                </button>

                <button
                    class="action-button delete-button"
                    onclick="deleteItem(${item.id})"
                >
                    Delete
                </button>

            </td>
        `;


        itemsTableBody.appendChild(row);

    });
}


// ------------------------------------
// Format date
// ------------------------------------

function formatDate(date) {

    if (!date) {
        return "";
    }


    return String(date)
        .substring(0, 10);
}


// ------------------------------------
// Delete item
// ------------------------------------

async function deleteItem(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this item?"
        );


    if (!confirmed) {
        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}/items/${id}`,
                {
                    method: "DELETE"
                }
            );


        if (!response.ok) {

            throw new Error(
                await getErrorMessage(
                    response
                )
            );
        }


        await response.json();


        showSuccess(
            "Item deleted successfully."
        );


        await loadItems();


    } catch (error) {

        console.error(
            "Error deleting item:",
            error
        );


        showError(
            "Unable to delete item. Please try again."
        );
    }
}


// ------------------------------------
// Update item
// ------------------------------------

async function updateItem(id) {

    const newName =
        prompt(
            "Enter the new item name:"
        );


    if (newName === null) {
        return;
    }


    if (newName.trim() === "") {

        showError(
            "Item name cannot be empty."
        );

        return;
    }


    if (newName.trim().length > 100) {

        showError(
            "Item name must not exceed 100 characters."
        );

        return;
    }


    try {

        // --------------------------------
        // Get current items
        // --------------------------------

        const response =
            await fetch(
                `${API_URL}/items`
            );


        if (!response.ok) {

            throw new Error(
                await getErrorMessage(
                    response
                )
            );
        }


        const items =
            await response.json();


        // --------------------------------
        // Find item
        // --------------------------------

        const item =
            items.find(
                item =>
                    item.id === id
            );


        if (!item) {

            showError(
                "Item not found."
            );

            return;
        }


        // --------------------------------
        // Stock value
        // --------------------------------

        const stockAvailable =
            item.stock_available === 1 ||
            item.stock_available === true;


        // --------------------------------
        // Update data
        // --------------------------------

        const updateData = {

            name:
                newName.trim(),

            itemTypeId:
                getTypeIdByName(
                    item.type_name
                ),

            purchaseDate:
                formatDate(
                    item.purchase_date
                ),

            stockAvailable

        };


        // --------------------------------
        // Send PUT request
        // --------------------------------

        const updateResponse =
            await fetch(
                `${API_URL}/items/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            updateData
                        )
                }
            );


        if (!updateResponse.ok) {

            throw new Error(
                await getErrorMessage(
                    updateResponse
                )
            );
        }


        await updateResponse.json();


        showSuccess(
            "Item updated successfully."
        );


        await loadItems();


    } catch (error) {

        console.error(
            "Error updating item:",
            error
        );


        showError(
            "Unable to update item. Please try again."
        );
    }
}


// ------------------------------------
// Get type ID by name
// ------------------------------------

function getTypeIdByName(typeName) {

    const type =
        itemTypes.find(
            type =>
                type.type_name === typeName
        );


    if (!type) {

        throw new Error(
            `Item type "${typeName}" was not found`
        );
    }


    return type.id;
}


// ------------------------------------
// Initial page loading
// ------------------------------------

async function initialize() {

    await loadItemTypes();

    await loadItems();


    if (
        document.querySelectorAll(
            ".item-row"
        ).length === 0
    ) {

        createItemRow();
    }
}


// ------------------------------------
// Start application
// ------------------------------------

initialize();