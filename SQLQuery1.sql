-- ===================================================
-- ECOMMERCE DATABASE SCHEMA - SQL SERVER
-- ===================================================

-- Tạo Database
CREATE DATABASE giuaky_qldupm;
GO

USE giuaky_qldupm;
GO

-- ===================================================
-- 1. BẢNG USERS (Người dùng)
-- ===================================================
CREATE TABLE Users (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    username NVARCHAR(50) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL,
    email NVARCHAR(100) NOT NULL UNIQUE,
    full_name NVARCHAR(100),
    phone NVARCHAR(20),
    role NVARCHAR(20) NOT NULL CHECK (role IN ('CUSTOMER', 'ADMIN')),
    status NVARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'BANNED')),
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    updated_at DATETIME2 NOT NULL DEFAULT GETDATE()
);


-- ===================================================
-- 2. BẢNG CATEGORIES (Danh mục sản phẩm)
-- ===================================================
CREATE TABLE Categories (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL UNIQUE,
    description NVARCHAR(500),
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    updated_at DATETIME2 NOT NULL DEFAULT GETDATE()
);

-- ===================================================
-- 3. BẢNG PRODUCTS (Sản phẩm)
-- ===================================================
CREATE TABLE Products (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(200) NOT NULL,
    description NVARCHAR(MAX),
    price DECIMAL(18,2) NOT NULL CHECK (price >= 0),
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    category_id BIGINT NOT NULL,
    image_url NVARCHAR(500),
    status NVARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'OUT_OF_STOCK')),
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    updated_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    FOREIGN KEY (category_id) REFERENCES Categories(id) ON DELETE CASCADE
);


-- ===================================================
-- 4. BẢNG ORDERS (Đơn hàng)
-- ===================================================
CREATE TABLE Orders (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    total_price DECIMAL(18,2) NOT NULL CHECK (total_price >= 0),
    status NVARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'SHIPPING', 'COMPLETED', 'CANCELLED')),
    payment_method NVARCHAR(20) NOT NULL DEFAULT 'COD',
    shipping_address NVARCHAR(500) NOT NULL,
    recipient_name NVARCHAR(100) NOT NULL,
    recipient_phone NVARCHAR(20) NOT NULL,
    notes NVARCHAR(500),
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    updated_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);


-- ===================================================
-- 5. BẢNG ORDER_ITEMS (Chi tiết đơn hàng)
-- ===================================================
CREATE TABLE Order_Items (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name NVARCHAR(200) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    price DECIMAL(18,2) NOT NULL CHECK (price >= 0),
    subtotal DECIMAL(18,2) NOT NULL CHECK (subtotal >= 0),
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    FOREIGN KEY (order_id) REFERENCES Orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES Products(id)
);

-- ===================================================
-- 6. BẢNG REFRESH_TOKENS (Token làm mới)
-- ===================================================
CREATE TABLE Refresh_Tokens (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token NVARCHAR(500) NOT NULL UNIQUE,
    expiry_date DATETIME2 NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);


-- ===================================================
-- TRIGGER: Tự động cập nhật updated_at
-- ===================================================

-- Trigger cho Users
GO
CREATE TRIGGER trg_users_update
ON Users
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Users
    SET updated_at = GETDATE()
    WHERE id IN (SELECT DISTINCT id FROM Inserted);
END;
GO

-- Trigger cho Categories
CREATE TRIGGER trg_categories_update
ON Categories
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Categories
    SET updated_at = GETDATE()
    WHERE id IN (SELECT DISTINCT id FROM Inserted);
END;
GO

-- Trigger cho Products
CREATE TRIGGER trg_products_update
ON Products
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Products
    SET updated_at = GETDATE()
    WHERE id IN (SELECT DISTINCT id FROM Inserted);
END;
GO

-- Trigger cho Orders
CREATE TRIGGER trg_orders_update
ON Orders
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Orders
    SET updated_at = GETDATE()
    WHERE id IN (SELECT DISTINCT id FROM Inserted);
END;
GO

-- ===================================================
-- DỮ LIỆU MẪU (SEED DATA)
-- ===================================================

-- Insert Admin User (password: admin123)
INSERT INTO Users (username, password, email, full_name, phone, role, status)
VALUES 
('admin', '$2a$10$XYZ123...', 'admin@ecommerce.com', 'Administrator', '0901234567', 'ADMIN', 'ACTIVE'),
('customer1', '$2a$10$ABC456...', 'customer1@gmail.com', 'Nguyen Van A', '0912345678', 'CUSTOMER', 'ACTIVE'),
('customer2', '$2a$10$DEF789...', 'customer2@gmail.com', 'Tran Thi B', '0923456789', 'CUSTOMER', 'ACTIVE');

-- Insert Categories
INSERT INTO Categories (name, description)
VALUES 
('Điện thoại', 'Điện thoại di động các loại'),
('Laptop', 'Máy tính xách tay'),
('Tai nghe', 'Tai nghe và phụ kiện âm thanh'),
('Phụ kiện', 'Phụ kiện điện thoại và máy tính'),
('Đồng hồ', 'Đồng hồ thông minh');

-- Insert Products
INSERT INTO Products (name, description, price, stock, category_id, image_url, status)
VALUES 
('iPhone 15 Pro Max', 'iPhone 15 Pro Max 256GB - Titan tự nhiên', 29990000, 50, 1, '/uploads/iphone15.jpg', 'ACTIVE'),
('Samsung Galaxy S24 Ultra', 'Samsung Galaxy S24 Ultra 512GB', 27990000, 30, 1, '/uploads/s24ultra.jpg', 'ACTIVE'),
('MacBook Pro M3', 'MacBook Pro 14 inch M3 8GB 512GB', 42990000, 20, 2, '/uploads/macbookm3.jpg', 'ACTIVE'),
('Dell XPS 15', 'Dell XPS 15 9530 i7 16GB 1TB', 38990000, 15, 2, '/uploads/dellxps15.jpg', 'ACTIVE'),
('AirPods Pro 2', 'AirPods Pro thế hệ 2 với USB-C', 5990000, 100, 3, '/uploads/airpodspro2.jpg', 'ACTIVE'),
('Sony WH-1000XM5', 'Tai nghe chống ồn Sony WH-1000XM5', 7990000, 40, 3, '/uploads/sonywh1000xm5.jpg', 'ACTIVE'),
('Apple Watch Series 9', 'Apple Watch Series 9 GPS 45mm', 10990000, 60, 5, '/uploads/applewatch9.jpg', 'ACTIVE'),
('Samsung Galaxy Watch 6', 'Samsung Galaxy Watch 6 Classic 47mm', 8990000, 35, 5, '/uploads/galaxywatch6.jpg', 'ACTIVE');

-- Insert Sample Orders
INSERT INTO Orders (user_id, total_price, status, payment_method, shipping_address, recipient_name, recipient_phone, notes)
VALUES 
(2, 35980000, 'COMPLETED', 'COD', '123 Nguyen Hue, Q1, TP.HCM', 'Nguyen Van A', '0912345678', 'Giao hàng giờ hành chính'),
(3, 13980000, 'SHIPPING', 'COD', '456 Le Loi, Q3, TP.HCM', 'Tran Thi B', '0923456789', 'Gọi trước khi giao'),
(2, 10990000, 'PENDING', 'COD', '123 Nguyen Hue, Q1, TP.HCM', 'Nguyen Van A', '0912345678', NULL);

-- Insert Order Items for Order 1
INSERT INTO Order_Items (order_id, product_id, product_name, quantity, price, subtotal)
VALUES 
(1, 1, 'iPhone 15 Pro Max', 1, 29990000, 29990000),
(1, 5, 'AirPods Pro 2', 1, 5990000, 5990000);

-- Insert Order Items for Order 2
INSERT INTO Order_Items (order_id, product_id, product_name, quantity, price, subtotal)
VALUES 
(2, 6, 'Sony WH-1000XM5', 1, 7990000, 7990000),
(2, 5, 'AirPods Pro 2', 1, 5990000, 5990000);

-- Insert Order Items for Order 3
INSERT INTO Order_Items (order_id, product_id, product_name, quantity, price, subtotal)
VALUES 
(3, 7, 'Apple Watch Series 9', 1, 10990000, 10990000);

-- ===================================================
-- VIEWS (Các view hữu ích)
-- ===================================================

-- View: Tổng quan đơn hàng
GO
CREATE VIEW vw_order_summary AS
SELECT 
    o.id AS order_id,
    o.created_at,
    u.username,
    u.email,
    o.total_price,
    o.status,
    o.shipping_address,
    o.recipient_name,
    o.recipient_phone,
    COUNT(oi.id) AS total_items
FROM Orders o
JOIN Users u ON o.user_id = u.id
LEFT JOIN Order_Items oi ON o.id = oi.order_id
GROUP BY o.id, o.created_at, u.username, u.email, o.total_price, o.status, 
         o.shipping_address, o.recipient_name, o.recipient_phone;
GO

-- View: Sản phẩm bán chạy
CREATE VIEW vw_top_selling_products AS
SELECT 
    p.id,
    p.name,
    p.price,
    SUM(oi.quantity) AS total_sold,
    SUM(oi.subtotal) AS total_revenue
FROM Products p
JOIN Order_Items oi ON p.id = oi.product_id
JOIN Orders o ON oi.order_id = o.id
WHERE o.status IN ('COMPLETED', 'SHIPPING')
GROUP BY p.id, p.name, p.price;
GO

-- View: Thống kê người dùng
CREATE VIEW vw_user_statistics AS
SELECT 
    u.id,
    u.username,
    u.email,
    u.role,
    COUNT(o.id) AS total_orders,
    COALESCE(SUM(o.total_price), 0) AS total_spent
FROM Users u
LEFT JOIN Orders o ON u.id = o.user_id
GROUP BY u.id, u.username, u.email, u.role;
GO

-- ===================================================
-- STORED PROCEDURES
-- ===================================================

-- SP: Lấy doanh thu theo tháng
CREATE PROCEDURE sp_get_monthly_revenue
    @year INT,
    @month INT
AS
BEGIN
    SELECT 
        DAY(created_at) AS day,
        SUM(total_price) AS revenue,
        COUNT(id) AS order_count
    FROM Orders
    WHERE YEAR(created_at) = @year 
      AND MONTH(created_at) = @month
      AND status IN ('COMPLETED', 'SHIPPING')
    GROUP BY DAY(created_at)
    ORDER BY day;
END;
GO

-- SP: Cập nhật stock khi đặt hàng
CREATE PROCEDURE sp_update_product_stock
    @product_id BIGINT,
    @quantity INT
AS
BEGIN
    UPDATE Products
    SET stock = stock - @quantity,
        status = CASE 
            WHEN (stock - @quantity) <= 0 THEN 'OUT_OF_STOCK'
            ELSE status
        END
    WHERE id = @product_id;
END;
GO

-- ===================================================
-- GRANT PERMISSIONS (Optional)
-- ===================================================
-- Tạo login và user cho ứng dụng
-- CREATE LOGIN ecommerce_app WITH PASSWORD = 'YourStrongPassword123!';
-- CREATE USER ecommerce_user FOR LOGIN ecommerce_app;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON SCHEMA::dbo TO ecommerce_user;
-- GO

PRINT 'Database schema created successfully!';
