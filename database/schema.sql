-- ============================================
-- Purchase Item Management
-- Database Schema
-- ============================================

CREATE DATABASE IF NOT EXISTS purchase_management;

USE purchase_management;


-- ============================================
-- Item Types
-- ============================================

CREATE TABLE IF NOT EXISTS item_types (

    id INT AUTO_INCREMENT PRIMARY KEY,

    type_name VARCHAR(100) NOT NULL UNIQUE

);


-- ============================================
-- Purchases
-- ============================================

CREATE TABLE IF NOT EXISTS purchases (

    id INT AUTO_INCREMENT PRIMARY KEY,

    purchase_date DATE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- ============================================
-- Items
-- ============================================

CREATE TABLE IF NOT EXISTS items (

    id INT AUTO_INCREMENT PRIMARY KEY,

    purchase_id INT NOT NULL,

    name VARCHAR(255) NOT NULL,

    purchase_date DATE NOT NULL,

    stock_available BOOLEAN NOT NULL DEFAULT FALSE,

    item_type_id INT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,


    -- Purchase relationship

    CONSTRAINT fk_items_purchase

        FOREIGN KEY (purchase_id)

        REFERENCES purchases(id)

        ON DELETE CASCADE,


    -- Item type relationship

    CONSTRAINT fk_items_type

        FOREIGN KEY (item_type_id)

        REFERENCES item_types(id)

);


-- ============================================
-- Seed Item Types
-- ============================================

INSERT IGNORE INTO item_types (type_name)
VALUES
    ('Electronics'),
    ('Furniture'),
    ('Clothing'),
    ('Books'),
    ('Grocery');