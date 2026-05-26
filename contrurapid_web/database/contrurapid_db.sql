-- ContruRapid - Base de datos MySQL
-- Catálogo de ferretería con precios de referencia Homecenter/Easy Colombia
-- Incluye image_url local para imágenes ilustrativas del catálogo
-- Generado el 2026-04-25. Los precios pueden cambiar por ciudad, inventario o promoción.

CREATE DATABASE IF NOT EXISTS contrurapid_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE contrurapid_db;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS payment_transactions;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS inventory_movements;
DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS suppliers;
DROP TABLE IF EXISTS addresses;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(35),
  password_hash VARCHAR(255),
  role ENUM('customer','admin','supplier') NOT NULL DEFAULT 'customer',
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE addresses (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  label VARCHAR(60) DEFAULT 'Obra',
  city VARCHAR(100) NOT NULL,
  address_line VARCHAR(220) NOT NULL,
  reference VARCHAR(220),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_addresses_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE suppliers (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(90) NOT NULL UNIQUE,
  website VARCHAR(180),
  supplier_type ENUM('reference_store','own_supplier') NOT NULL DEFAULT 'reference_store',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE categories (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(90) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(220),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE products (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id BIGINT UNSIGNED NOT NULL,
  supplier_id BIGINT UNSIGNED NULL,
  sku VARCHAR(60) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  description TEXT,
  unit VARCHAR(30) NOT NULL DEFAULT 'unidad',
  price DECIMAL(12,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  min_stock INT NOT NULL DEFAULT 5,
  source_product_name VARCHAR(180),
  source_price DECIMAL(12,2),
  source_checked_at DATE,
  price_note VARCHAR(255),
  image_url VARCHAR(255),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_products_category (category_id),
  INDEX idx_products_supplier (supplier_id),
  INDEX idx_products_active (is_active),
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_products_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE inventory_movements (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id BIGINT UNSIGNED NOT NULL,
  movement_type ENUM('in','out','adjustment') NOT NULL,
  quantity INT NOT NULL,
  note VARCHAR(220),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_inventory_product FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE carts (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NULL,
  session_token VARCHAR(120) NULL,
  status ENUM('open','converted','abandoned') NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_carts_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE cart_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cart_id BIGINT UNSIGNED NOT NULL,
  product_id BIGINT UNSIGNED NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cart_product (cart_id, product_id),
  CONSTRAINT fk_cart_items_cart FOREIGN KEY (cart_id) REFERENCES carts(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_cart_items_product FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE orders (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_number VARCHAR(40) NOT NULL UNIQUE,
  user_id BIGINT UNSIGNED NULL,
  customer_name VARCHAR(120) NOT NULL,
  customer_email VARCHAR(160) NOT NULL,
  customer_phone VARCHAR(35),
  delivery_city VARCHAR(100) NOT NULL,
  delivery_address VARCHAR(220) NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  shipping DECIMAL(12,2) NOT NULL DEFAULT 0,
  tax DECIMAL(12,2) NOT NULL DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  status ENUM('pending','paid','preparing','dispatched','delivered','cancelled') NOT NULL DEFAULT 'pending',
  notes VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE order_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id BIGINT UNSIGNED NOT NULL,
  product_id BIGINT UNSIGNED NOT NULL,
  product_name VARCHAR(160) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(12,2) NOT NULL,
  line_total DECIMAL(12,2) NOT NULL,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE payment_transactions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id BIGINT UNSIGNED NOT NULL,
  provider VARCHAR(80) NOT NULL DEFAULT 'demo_gateway',
  payment_method ENUM('card','pse','bank_transfer','cash_on_delivery') NOT NULL,
  transaction_reference VARCHAR(120) NOT NULL UNIQUE,
  amount DECIMAL(12,2) NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'COP',
  status ENUM('created','approved','declined','pending','refunded') NOT NULL DEFAULT 'created',
  provider_response JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_order FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE contact_messages (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new','contacted','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO suppliers (name, website, supplier_type) VALUES
('Homecenter', 'homecenter.com.co', 'reference_store'),
('Easy', 'easy.com.co', 'reference_store');

INSERT INTO categories (name, slug, description) VALUES
('Cementos y morteros', 'cementos-y-morteros', 'Cementos, morteros e impermeabilizantes para obra gris'),
('Acabados y adhesivos', 'acabados-y-adhesivos', 'Pegantes, masillas y productos para terminación'),
('Pinturas', 'pinturas', 'Pinturas, selladores y recubrimientos'),
('Acero y varillas', 'acero-y-varillas', 'Varillas, barras y acero de refuerzo'),
('Tubería PVC', 'tuberia-pvc', 'Tuberías sanitarias, presión y ventilación'),
('Fijaciones', 'fijaciones', 'Tornillos, anclajes y elementos de fijación'),
('Herramientas eléctricas', 'herramientas-electricas', 'Herramientas eléctricas para perforación y obra'),
('Seguridad industrial', 'seguridad-industrial', 'Elementos de protección personal para construcción');

INSERT INTO products (category_id, supplier_id, sku, name, description, unit, price, stock, min_stock, source_product_name, source_price, source_checked_at, price_note, image_url, is_featured) VALUES
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_CEMENTO_ARGOS_GRIS_50_KG', 'Cemento Argos Gris 50 kg', 'Cemento gris de uso general para morteros, concretos y reparaciones de obra.', 'saco', 32600.00, 180, 10, 'Cemento Argos Gris 50kg', 32600.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-01-cemento-argos-gris-50-kg.svg', TRUE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_CEMENTO_GRIS_TOPEX_50_KG', 'Cemento Gris Topex 50 kg', 'Alternativa económica para mezclas generales, pañetes y fundición liviana.', 'saco', 28900.00, 140, 10, 'Cemento Gris Topex Uso General 50kg', 28900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-02-cemento-gris-topex-50-kg.svg', TRUE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_CEMENTO_CEMEX_SUPER_RESISTENTE_50_KG', 'Cemento Cemex Super Resistente 50 kg', 'Cemento para proyectos que requieren buena resistencia y desempeño estable.', 'saco', 32800.00, 95, 10, 'Cemento Cemex Super Resistente 50 Kg', 32800.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-03-cemento-cemex-super-resistente-50-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_CEMENTO_ARGOS_ESTRUCTURAL_42_5_KG', 'Cemento Argos Estructural 42.5 kg', 'Presentación estructural para elementos de concreto y trabajos exigentes.', 'saco', 33600.00, 70, 10, 'Cemento Argos Estructural 42.5kg', 33600.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-04-cemento-argos-estructural-42-5-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_CEMENTO_ARGOS_BLANCO_40_KG', 'Cemento Argos Blanco 40 kg', 'Cemento blanco para acabados, enchapes y mezclas arquitectónicas.', 'saco', 76900.00, 38, 10, 'Cemento Argos Blanco 40 Kg', 76900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-05-cemento-argos-blanco-40-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_CEMENTO_TIPO_I_GRIS_50_KG', 'Cemento Tipo I Gris 50 kg', 'Cemento gris Tipo I para obras generales, mampostería y mezclas en sitio.', 'saco', 32600.00, 120, 10, 'Cemento Tipo I gris x50 kg', 32600.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-06-cemento-tipo-i-gris-50-kg.svg', TRUE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_CEMENTO_CEMEX_USO_GENERAL_50_KG', 'Cemento Cemex Uso General 50 kg', 'Saco de cemento Cemex para mezclas y trabajos de construcción general.', 'saco', 35000.00, 85, 10, 'Cemento gris Tp1 Cemex Usogeneral50K', 35000.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-07-cemento-cemex-uso-general-50-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='cementos-y-morteros'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_SIKA_101_MORTERO_PLUS_GRIS_50_KG', 'Sika 101 Mortero Plus Gris 50 kg', 'Mortero impermeable para protección de superficies en contacto con humedad.', 'saco', 242200.00, 24, 10, 'Recubrimiento impermeable 101 Mortero Plus gris x50kg Sika', 242200.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-08-sika-101-mortero-plus-gris-50-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='acabados-y-adhesivos'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_PEGANTE_CERAMICO_TOPEX_GRIS_25_KG', 'Pegante Cerámico Topex Gris 25 kg', 'Adhesivo para instalación de cerámica y enchapes interiores.', 'saco', 31700.00, 130, 10, 'Pegante Cerámico Topex Gris 25kg', 31700.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-09-pegante-ceramico-topex-gris-25-kg.svg', TRUE),
((SELECT id FROM categories WHERE slug='acabados-y-adhesivos'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_MORTERO_IMPERMEABLE_TOPEX_GRIS_25_KG', 'Mortero Impermeable Topex Gris 25 kg', 'Mortero para impermeabilizar y nivelar zonas expuestas a humedad.', 'saco', 53900.00, 65, 10, 'Mortero Impermeable Gris 25 Kg Topex', 53900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-10-mortero-impermeable-topex-gris-25-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='acabados-y-adhesivos'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_MASILLA_SUPERMASTICK_MAX_28_KG', 'Masilla Supermastick Max 28 kg', 'Masilla lista para acabados, resanes y juntas en proyectos livianos.', 'cuñete', 64900.00, 45, 10, 'Masilla Supermastick Max Cuñete x28 Kg', 64900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-11-masilla-supermastick-max-28-kg.svg', FALSE),
((SELECT id FROM categories WHERE slug='pinturas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_PINTURA_INTERIOR_TECHOS_BLANCO_1_GALON', 'Pintura Interior Techos Blanco 1 galón', 'Pintura blanca para interiores y techos con buen rendimiento en obra.', 'galón', 34900.00, 55, 10, 'Pintura para Interior Techos Blanco Kolor 1 galón', 34900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-12-pintura-interior-techos-blanco-1-galon.svg', TRUE),
((SELECT id FROM categories WHERE slug='pinturas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_PINTURA_FACHADA_TOPEX_BLANCO_1_GALON', 'Pintura Fachada Topex Blanco 1 galón', 'Pintura para fachadas y exteriores con acabado blanco.', 'galón', 80900.00, 46, 10, 'Pintura Topex Para Fachadas Blanco 1 Galón', 80900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-13-pintura-fachada-topex-blanco-1-galon.svg', FALSE),
((SELECT id FROM categories WHERE slug='pinturas'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_PINTURA_ACRILICA_ALTA_ASEPSIA_BLANCO_1_GALON', 'Pintura Acrílica Alta Asepsia Blanco 1 galón', 'Pintura acrílica blanca recomendada para espacios que requieren limpieza frecuente.', 'galón', 136900.00, 30, 10, 'Pintura Acrílica Alta Asepsia Blanco Galón', 136900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-14-pintura-acrilica-alta-asepsia-blanco-1-galon.svg', FALSE),
((SELECT id FROM categories WHERE slug='acero-y-varillas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_VARILLA_CORRUGADA_1_4_PULG_X_6_M', 'Varilla Corrugada 1/4 pulg x 6 m', 'Varilla de acero para amarres, refuerzos livianos y estructuras pequeñas.', 'unidad', 6890.00, 320, 10, 'Varilla G-60 W 1/4-Pulg X 6M', 6890.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-15-varilla-corrugada-1-4-pulg-x-6-m.svg', FALSE),
((SELECT id FROM categories WHERE slug='acero-y-varillas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_VARILLA_CORRUGADA_3_8_PULG_X_6_M', 'Varilla Corrugada 3/8 pulg x 6 m', 'Acero corrugado de refuerzo para vigas, placas y columnas livianas.', 'unidad', 14990.00, 240, 10, 'Varilla G-60 W 3/8-Pulg X 6M', 14990.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-16-varilla-corrugada-3-8-pulg-x-6-m.svg', TRUE),
((SELECT id FROM categories WHERE slug='acero-y-varillas'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_BARRA_CORRUGADA_G_60_3_8_PULG_X_6_M', 'Barra Corrugada G-60 3/8 pulg x 6 m', 'Barra corrugada para refuerzo estructural y trabajos de concreto armado.', 'unidad', 14850.00, 210, 10, 'Barra Corrugada G-60 3/8" 6M', 14850.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-17-barra-corrugada-g-60-3-8-pulg-x-6-m.svg', TRUE),
((SELECT id FROM categories WHERE slug='acero-y-varillas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_VARILLA_CORRUGADA_1_2_PULG_X_6_M', 'Varilla Corrugada 1/2 pulg x 6 m', 'Varilla de mayor calibre para columnas, vigas y estructuras de mayor carga.', 'unidad', 23990.00, 180, 10, 'Varilla G-60 W 1/2pulg x6m Corrugada', 23990.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-18-varilla-corrugada-1-2-pulg-x-6-m.svg', TRUE),
((SELECT id FROM categories WHERE slug='acero-y-varillas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_VARILLA_CORRUGADA_5_8_PULG_X_6_M', 'Varilla Corrugada 5/8 pulg x 6 m', 'Acero corrugado para trabajos estructurales exigentes.', 'unidad', 38400.00, 96, 10, 'Varilla G-60 W 5/8-Pulg X 6M', 38400.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-19-varilla-corrugada-5-8-pulg-x-6-m.svg', FALSE),
((SELECT id FROM categories WHERE slug='tuberia-pvc'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_TUBO_SANITARIO_PVC_4_PULG_X_1_M', 'Tubo Sanitario PVC 4 pulg x 1 m', 'Tubo PVC sanitario para instalaciones prediales y reparaciones rápidas.', 'unidad', 14850.00, 160, 10, 'Tubo Sanitario 4'' X 1M', 14850.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-20-tubo-sanitario-pvc-4-pulg-x-1-m.svg', FALSE),
((SELECT id FROM categories WHERE slug='tuberia-pvc'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_TUBO_SANITARIO_PVC_4_PULG_X_6_M_PAVCO', 'Tubo Sanitario PVC 4 pulg x 6 m Pavco', 'Tubería sanitaria de 6 metros para aguas servidas, lluvia y ventilación.', 'unidad', 95900.00, 80, 10, 'Tubo Sanitario 4'' X 6 Metros', 95900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-21-tubo-sanitario-pvc-4-pulg-x-6-m-pavco.svg', TRUE),
((SELECT id FROM categories WHERE slug='tuberia-pvc'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TUBO_PVC_SANITARIA_4_PULG_X_6_M_GERFOR', 'Tubo PVC Sanitaria 4 pulg x 6 m Gerfor', 'Tubo Gerfor para redes sanitarias domiciliarias y comerciales.', 'unidad', 99900.00, 75, 10, 'Tubo Pvc Sanitaria 4" x 6 Metros Gerfor', 99900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-22-tubo-pvc-sanitaria-4-pulg-x-6-m-gerfor.svg', FALSE),
((SELECT id FROM categories WHERE slug='tuberia-pvc'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TUBO_PVC_VENTILACION_4_PULG_X_6_M_GERFOR', 'Tubo PVC Ventilación 4 pulg x 6 m Gerfor', 'Tubería PVC para ventilación sanitaria en instalaciones de obra.', 'unidad', 92900.00, 62, 10, 'Tubo Pvc Ventilacion 4" x 6 Metros Gerfor', 92900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-23-tubo-pvc-ventilacion-4-pulg-x-6-m-gerfor.svg', FALSE),
((SELECT id FROM categories WHERE slug='tuberia-pvc'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TUBO_PVC_PRESION_1_1_4_PULG_X_6_M', 'Tubo PVC Presión 1 1/4 pulg x 6 m', 'Tubo de presión para conducción hidráulica en redes de agua.', 'unidad', 69900.00, 70, 10, 'Tubo Pvc Presion 1.1/4" x 6 Metros Rde 21 Gerfor', 69900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-24-tubo-pvc-presion-1-1-4-pulg-x-6-m.svg', FALSE),
((SELECT id FROM categories WHERE slug='fijaciones'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_TORNILLO_PANEL_YESO_6_X_1_PULG_X_500_UND', 'Tornillo Panel Yeso 6 x 1 pulg x 500 und', 'Tornillos para instalación de drywall, panel yeso y perfilería liviana.', 'caja', 13900.00, 210, 10, 'Tornillo Panel Yeso Punta Aguda 6x1Pg 500 Und Fixser', 13900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-25-tornillo-panel-yeso-6-x-1-pulg-x-500-und.svg', FALSE),
((SELECT id FROM categories WHERE slug='fijaciones'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TORNILLO_DRYWALL_6_X_1_PULG_X_500_UND', 'Tornillo Drywall 6 x 1 pulg x 500 und', 'Caja de tornillos drywall para montaje de paneles y estructuras interiores.', 'caja', 21990.00, 185, 10, 'Tornillo Drywall 6x1Pg 500U', 21990.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-26-tornillo-drywall-6-x-1-pulg-x-500-und.svg', FALSE),
((SELECT id FROM categories WHERE slug='fijaciones'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TORNILLO_DRYWALL_6_X_1_1_4_PULG_X_500_UND', 'Tornillo Drywall 6 x 1 1/4 pulg x 500 und', 'Tornillería para drywall y fijaciones de placa con mayor longitud.', 'caja', 27990.00, 160, 10, 'Tornillo Drywall 6*1.1/4" 500U', 27990.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-27-tornillo-drywall-6-x-1-1-4-pulg-x-500-und.svg', FALSE),
((SELECT id FROM categories WHERE slug='herramientas-electricas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_TALADRO_PERCUTOR_ENERGY_550W_1_2_PULG', 'Taladro Percutor Energy 550W 1/2 pulg', 'Taladro percutor económico para perforación básica en obra y mantenimiento.', 'unidad', 99900.00, 32, 10, 'Taladro Percutor Atornillador 550W 13 mm 1/2 Pulgada Energy', 99900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-28-taladro-percutor-energy-550w-1-2-pulg.svg', TRUE),
((SELECT id FROM categories WHERE slug='herramientas-electricas'), (SELECT id FROM suppliers WHERE name='Homecenter'), 'HOMECENTER_TALADRO_PERCUTOR_BOSCH_550W_CON_MALETIN', 'Taladro Percutor Bosch 550W con maletín', 'Taladro Bosch con maletín para trabajos frecuentes de perforación.', 'unidad', 268900.00, 18, 10, 'Taladro Percutor 1/2 Pulgada 550W + Maletín Plástico Bosch', 268900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-29-taladro-percutor-bosch-550w-con-maletin.svg', FALSE),
((SELECT id FROM categories WHERE slug='herramientas-electricas'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TALADRO_PERCUTOR_SKIL_570W_110V', 'Taladro Percutor Skil 570W 110V', 'Taladro Skil con percusión para concreto, mampostería, madera y metal.', 'unidad', 251990.00, 22, 10, 'Taladro percutor 6555 570W 110V llave de mandril Skil', 251990.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-30-taladro-percutor-skil-570w-110v.svg', FALSE),
((SELECT id FROM categories WHERE slug='herramientas-electricas'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_TALADRO_PERCUTOR_BOSCH_18V_BATERIA', 'Taladro Percutor Bosch 18V + batería', 'Taladro inalámbrico Bosch para movilidad en obra y trabajos profesionales.', 'unidad', 419900.00, 15, 10, 'Taladro percutor inalámbrico 13 mm 18V GSB 183-Li + batería', 419900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-31-taladro-percutor-bosch-18v-bateria.svg', FALSE),
((SELECT id FROM categories WHERE slug='seguridad-industrial'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_CASCO_SEGURIDAD_TIPO_I_CLASE_E_AMARILLO', 'Casco Seguridad Tipo I Clase E Amarillo', 'Casco de protección para personal de obra y visitas técnicas.', 'unidad', 16150.00, 150, 10, 'Casco Seguridad Tipo I Clase E Yg Amarillo', 16150.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-32-casco-seguridad-tipo-i-clase-e-amarillo.svg', TRUE),
((SELECT id FROM categories WHERE slug='seguridad-industrial'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_GUANTE_NYLON_RECUBIERTO_NITRILO_T8', 'Guante Nylon Recubierto Nitrilo T8', 'Guantes con recubrimiento de nitrilo para agarre y protección manual.', 'par', 8900.00, 260, 10, 'Guante Nylon Recubierto Nitrilo T8', 8900.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-33-guante-nylon-recubierto-nitrilo-t8.svg', FALSE),
((SELECT id FROM categories WHERE slug='seguridad-industrial'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_GAFAS_DE_SEGURIDAD_TRANSPARENTE_WORKPRO', 'Gafas de Seguridad Transparente Workpro', 'Lentes de seguridad para protección ocular en corte, polvo y perforación.', 'unidad', 8990.00, 180, 10, 'Gafas de seguridad transparente Workpro', 8990.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-34-gafas-de-seguridad-transparente-workpro.svg', FALSE),
((SELECT id FROM categories WHERE slug='seguridad-industrial'), (SELECT id FROM suppliers WHERE name='Easy'), 'EASY_BOTA_PVC_PANTANO_NEGRA', 'Bota PVC Pantano Negra', 'Botas PVC para trabajo en zonas húmedas, barro y actividades de obra.', 'par', 39890.00, 90, 10, 'Bota PVC talla 42 Pantano negro', 39890.00, '2026-04-25', 'Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.', 'assets/products/product-35-bota-pvc-pantano-negra.svg', FALSE);

INSERT INTO users (full_name, email, phone, role) VALUES
('Administrador ContruRapid', 'admin@contrurapid.com', '3000000000', 'admin'),
('Cliente Demo', 'cliente@contrurapid.com', '3111111111', 'customer');

INSERT INTO addresses (user_id, label, city, address_line, reference) VALUES
((SELECT id FROM users WHERE email='cliente@contrurapid.com'), 'Obra principal', 'Bogotá', 'Cra 10 # 20 - 30', 'Recepción de materiales en portería');

CREATE OR REPLACE VIEW active_products_view AS
SELECT
  p.id,
  p.sku,
  p.name,
  c.name AS category,
  s.name AS supplier_reference,
  p.unit,
  p.price,
  p.stock,
  p.source_product_name,
  p.source_price,
  p.source_checked_at,
  p.is_featured
FROM products p
JOIN categories c ON c.id = p.category_id
LEFT JOIN suppliers s ON s.id = p.supplier_id
WHERE p.is_active = TRUE AND c.is_active = TRUE;

CREATE OR REPLACE VIEW low_stock_view AS
SELECT
  p.id,
  p.sku,
  p.name,
  p.stock,
  p.min_stock
FROM products p
WHERE p.stock <= p.min_stock;

-- Nota de implementación:
-- HTML/CSS/JS no deben conectarse directamente a MySQL desde el navegador.
-- Para producción, crea un backend seguro con endpoints para productos, carrito,
-- pedidos y pagos. Integra Mercado Pago, Wompi, Stripe, PayU u otro proveedor
-- usando llaves privadas únicamente en el servidor.
