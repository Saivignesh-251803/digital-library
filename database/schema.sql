-- Digital Library Database Schema
-- Compatible with MySQL 8.0+ / PlanetScale / Railway / ClearDB

CREATE DATABASE IF NOT EXISTS digital_library CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE digital_library;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'USER') NOT NULL DEFAULT 'USER',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    profile_picture VARCHAR(500),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_active (active)
);

-- Books table
CREATE TABLE IF NOT EXISTS books (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    description TEXT,
    category VARCHAR(100),
    publisher VARCHAR(255),
    publication_year INT,
    language VARCHAR(50) DEFAULT 'English',
    total_copies INT NOT NULL DEFAULT 1,
    available_copies INT NOT NULL DEFAULT 1,
    cover_image_url VARCHAR(1000),
    cover_image_public_id VARCHAR(500),
    pdf_url VARCHAR(1000),
    pdf_public_id VARCHAR(500),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    rating DOUBLE,
    rating_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FULLTEXT INDEX idx_search (title, author, description),
    INDEX idx_category (category),
    INDEX idx_active (active),
    INDEX idx_isbn (isbn)
);

-- Borrow records table
CREATE TABLE IF NOT EXISTS borrow_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    book_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    borrowed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMP,
    returned_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'BORROWED',
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_book_id (book_id),
    INDEX idx_status (status)
);

-- Insert default admin (password: jasmitha@24 - BCrypt hashed)
-- The application will auto-create this on startup, but you can also use this:
-- INSERT IGNORE INTO users (name, email, password, role, active)
-- VALUES ('Admin', 'jasmithaattili@gmail.com', '$2a$10$...bcrypt_hash...', 'ADMIN', TRUE);

-- Sample books (optional seed data)
INSERT IGNORE INTO books (title, author, isbn, description, category, publisher, publication_year, language, total_copies, available_copies)
VALUES 
('The Great Gatsby', 'F. Scott Fitzgerald', '9780743273565', 'A novel about the American Dream set in the Jazz Age.', 'Fiction', 'Scribner', 1925, 'English', 5, 5),
('To Kill a Mockingbird', 'Harper Lee', '9780061935466', 'A powerful story of racial injustice and moral growth in the American South.', 'Fiction', 'HarperCollins', 1960, 'English', 3, 3),
('Clean Code', 'Robert C. Martin', '9780132350884', 'A handbook of agile software craftsmanship.', 'Technology', 'Prentice Hall', 2008, 'English', 4, 4),
('Atomic Habits', 'James Clear', '9780735211292', 'An easy and proven way to build good habits and break bad ones.', 'Self Help', 'Avery', 2018, 'English', 6, 6),
('Sapiens', 'Yuval Noah Harari', '9780062316097', 'A brief history of humankind from the Stone Age to the present.', 'History', 'Harper', 2011, 'English', 4, 4);
