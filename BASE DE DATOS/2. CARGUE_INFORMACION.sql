INSERT INTO vendedor (nombre, email, telefono) VALUES
('Juan Pérez', 'juan.perez@mail.com', '3001111111'),
('Ana Gómez', 'ana.gomez@mail.com', '3002222222'),
('Carlos Ruiz', 'carlos.ruiz@mail.com', '3003333333'),
('Laura Torres', 'laura.torres@mail.com', '3004444444'),
('Pedro Díaz', 'pedro.diaz@mail.com', '3005555555');


INSERT INTO producto (nombre, precio, stock) VALUES
('Mouse inalámbrico', 45000.00, 50),
('Teclado mecánico', 120000.00, 30),
('Monitor 24 pulgadas', 750000.00, 15),
('Laptop', 2800000.00, 8),
('Audífonos Bluetooth', 180000.00, 40);


INSERT INTO venta (cantidad, total, producto_id, vendedor_id) VALUES
(2, 90000.00, 1, 1),
(1, 120000.00, 2, 2),
(1, 750000.00, 3, 3),
(1, 2800000.00, 4, 4),
(2, 360000.00, 5, 5);
