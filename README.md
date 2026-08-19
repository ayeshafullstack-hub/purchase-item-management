# Purchase Item Management

A full-stack web application for managing purchases and their associated items.

Users can create purchases with multiple items, view item details, update items, and delete items through a responsive web interface.

# Features

- Create purchases with multiple items
- Dynamically add items
- Select item types from the database
- View all items in a table
- SQL JOIN between items and item_types
- Update item details
- Delete items with confirmation
- Frontend and backend validation
- MySQL transactions
- Foreign key relationships
- Connection pooling using mysql2
- Centralized error handling
- User-friendly error messages
- Duplicate submission prevention
- Responsive UI
- Environment-based configuration

## Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

### Backend

- Node.js
- Express.js
- mysql2
- CORS
- dotenv

### Database

- MySQL
- MySQL Workbench

---

## Architecture

```text
Frontend
   │
   │ Fetch / JSON
   ↓
Express.js
   │
   ↓
Routes
   │
   ↓
Controllers
   │
   ├── Validation
   │
   ↓
MySQL Connection Pool
   │
   ↓
MySQL
   │
   ├── purchases
   ├── items
   └── item_types
```

## Database Relationships

```text
purchases
    1
    │
    │
    N
  items
    N
    │
    │
    1
item_types
```

## Explanation
1. One purchase can have multiple items.
2. One item type can be associated with multiple items.
3. `items.purchase_id` references `purchases.id`.
4. `items.item_type_id` references `item_types.id`.
:::

## SQL JOIN

The application uses a SQL JOIN to retrieve item information together with its item type.

```sql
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
ORDER BY i.id DESC;
```

## API Endpoints

- Base URL:

http://localhost:5000/api

### Item Types
GET /api/item-types

### Items
GET /api/items
PUT /api/items/:id
DELETE /api/items/:id

### Purchases
POST /api/purchases

## Project Structure
```text
purchase-item-management/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── itemController.js
│   │   ├── itemTypeController.js
│   │   └── purchaseController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── itemRoutes.js
│   │   ├── itemTypeRoutes.js
│   │   └── purchaseRoutes.js
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── database/
│   └── schema.sql
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
└── README.md
```

## Setup
1. Install dependencies
cd backend
npm install
2. Configure environment variables
Create:
backend/.env
- Example:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=purchase_management
DB_PORT=3306
PORT=5000

Replace your_password with your actual MySQL password.

Do not commit the real .env file or database password to Git.

3. Configure MySQL

- Create/configure the database using:

database/schema.sql

The existing database can continue to be managed through MySQL Workbench.

4. Start the backend
node server.js

- The API runs at:

http://localhost:5000

5. Start the frontend

Open:

- frontend/index.html

in a browser.

- The frontend communicates with the backend through the API:

http://localhost:5000/api

## Transaction Handling

Purchase creation uses a MySQL transaction:
```text
Begin Transaction
       ↓
Create Purchase
       ↓
Create Items
       ↓
Commit
```

If an operation fails:

```text
Error
 ↓
Rollback
 ↓
Release Connection
```

This ensures that a purchase and its items are created consistently.

## HTTP Status Codes
Status	Purpose
200	Successful request
201	Resource created
400	Invalid input
404	Resource not found
409	Conflict
500	Server error

## Error Handling

The application validates requests on both the frontend and backend and provides meaningful messages such as:

- Purchase date is required
- Item name is required
- Invalid item type
- Item not found

Technical database or server errors are not exposed directly to the user.

## Future Improvements
- Authentication and authorization
- Pagination
- Search and filtering
- Automated testing
- API documentation
- Docker support
- Production deployment


# Author

Ayesha
Purchase Item Management