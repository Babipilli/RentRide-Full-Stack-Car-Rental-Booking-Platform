-- ============================================================================
-- DATABASE CREATION SCRIPT: Car Rental Management System
-- MySQL 8.0+ | InnoDB | utf8mb4
-- ============================================================================

CREATE DATABASE IF NOT EXISTS car_rental_db
DEFAULT CHARACTER SET utf8mb4
DEFAULT COLLATE utf8mb4_unicode_ci;

USE car_rental_db;

DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS variants;
DROP TABLE IF EXISTS companies;
DROP TABLE IF EXISTS driving_licenses;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS admins;

-- 1. ADMINS
CREATE TABLE admins (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ROLE_ADMIN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. CUSTOMERS
CREATE TABLE customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    contact_number VARCHAR(20) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(50) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ROLE_CUSTOMER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_customers_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. DRIVING LICENSES
CREATE TABLE driving_licenses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL UNIQUE,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    expiry_date DATE NOT NULL,
    license_image VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_license_customer FOREIGN KEY (customer_id)
        REFERENCES customers(id) ON DELETE CASCADE,
    INDEX idx_license_number (license_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. COMPANIES
CREATE TABLE companies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_company_name (company_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. VARIANTS
CREATE TABLE variants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    variant_name VARCHAR(100) NOT NULL,
    description TEXT DEFAULT NULL,
    image VARCHAR(255) DEFAULT NULL,
    model_number VARCHAR(50) NOT NULL,
    model_year INT NOT NULL,
    fuel_type ENUM('PETROL','DIESEL','ELECTRIC','CNG') NOT NULL,
    ac ENUM('YES','NO') NOT NULL DEFAULT 'YES',
    seating_capacity INT NOT NULL,
    rent_per_day DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_variant_company FOREIGN KEY (company_id)
        REFERENCES companies(id) ON DELETE RESTRICT,
    INDEX idx_variant_company (company_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. VEHICLES
CREATE TABLE vehicles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    variant_id BIGINT NOT NULL,
    registration_number VARCHAR(30) NOT NULL UNIQUE,
    availability_status ENUM('AVAILABLE','BOOKED','MAINTENANCE') NOT NULL DEFAULT 'AVAILABLE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_vehicle_variant FOREIGN KEY (variant_id)
        REFERENCES variants(id) ON DELETE RESTRICT,
    INDEX idx_vehicle_reg_num (registration_number),
    INDEX idx_vehicle_status (availability_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. BOOKINGS
CREATE TABLE bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    variant_id BIGINT NOT NULL,
    vehicle_id BIGINT DEFAULT NULL,
    from_date DATE NOT NULL,
    to_date DATE NOT NULL,
    total_days INT NOT NULL,
    total_rent DECIMAL(10,2) NOT NULL,
    booking_status ENUM('PENDING','APPROVED','REJECTED','DEACTIVATED','PAID_AND_CONFIRMED') NOT NULL DEFAULT 'PENDING',
    payment_status ENUM('PENDING','PAID') NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_booking_customer FOREIGN KEY (customer_id)
        REFERENCES customers(id) ON DELETE RESTRICT,
    CONSTRAINT fk_booking_variant FOREIGN KEY (variant_id)
        REFERENCES variants(id) ON DELETE RESTRICT,
    CONSTRAINT fk_booking_vehicle FOREIGN KEY (vehicle_id)
        REFERENCES vehicles(id) ON DELETE SET NULL,
    INDEX idx_booking_customer (customer_id),
    INDEX idx_booking_status (booking_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. PAYMENTS
CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_id BIGINT NOT NULL UNIQUE,
    transaction_id VARCHAR(100) NOT NULL UNIQUE,
    card_holder_name VARCHAR(100) NOT NULL,
    card_number VARCHAR(20) NOT NULL,
    expiry VARCHAR(10) NOT NULL,
    cvv VARCHAR(4) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    transaction_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_status ENUM('PAID') NOT NULL DEFAULT 'PAID',
    CONSTRAINT fk_payment_booking FOREIGN KEY (booking_id)
        REFERENCES bookings(id) ON DELETE CASCADE,
    INDEX idx_payment_txn (transaction_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================================
-- DEFAULT ADMIN SEED (handled programmatically at startup via DefaultAdminInitializer)
-- Spring Boot's BCrypt will encode admin123 at runtime.
-- ============================================================================
