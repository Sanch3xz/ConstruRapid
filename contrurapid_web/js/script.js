// ContruRapid - funcionalidad del catálogo, carrito y pago demo
const products = [
  {
    "id": 1,
    "name": "Cemento Argos Gris 50 kg",
    "category": "Cementos y morteros",
    "price": 32600,
    "stock": 180,
    "unit": "saco",
    "icon": "▰",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Cemento Argos Gris 50kg",
    "description": "Cemento gris de uso general para morteros, concretos y reparaciones de obra.",
    "priceSource": 32600,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/CementoArgosGris.jpg",
    "imageAlt": "Imagen ilustrativa de Cemento Argos Gris 50 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 2,
    "name": "Cemento Gris Topex 50 kg",
    "category": "Cementos y morteros",
    "price": 28900,
    "stock": 140,
    "unit": "saco",
    "icon": "▰",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Cemento Gris Topex Uso General 50kg",
    "description": "Alternativa económica para mezclas generales, pañetes y fundición liviana.",
    "priceSource": 28900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/CementoGrisTopex.jpg",
    "imageAlt": "Imagen ilustrativa de Cemento Gris Topex 50 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 3,
    "name": "Cemento Cemex Super Resistente 50 kg",
    "category": "Cementos y morteros",
    "price": 32800,
    "stock": 95,
    "unit": "saco",
    "icon": "▰",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Cemento Cemex Super Resistente 50 Kg",
    "description": "Cemento para proyectos que requieren buena resistencia y desempeño estable.",
    "priceSource": 32800,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/cemento.jpg",
    "imageAlt": "Imagen ilustrativa de Cemento Cemex Super Resistente 50 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 4,
    "name": "Cemento Argos Estructural 42.5 kg",
    "category": "Cementos y morteros",
    "price": 33600,
    "stock": 70,
    "unit": "saco",
    "icon": "▰",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Cemento Argos Estructural 42.5kg",
    "description": "Presentación estructural para elementos de concreto y trabajos exigentes.",
    "priceSource": 33600,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/cemento3.jpg",
    "imageAlt": "Imagen ilustrativa de Cemento Argos Estructural 42.5 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 5,
    "name": "Cemento Argos Blanco 40 kg",
    "category": "Cementos y morteros",
    "price": 76900,
    "stock": 38,
    "unit": "saco",
    "icon": "▰",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Cemento Argos Blanco 40 Kg",
    "description": "Cemento blanco para acabados, enchapes y mezclas arquitectónicas.",
    "priceSource": 76900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/cemento4.webp",
    "imageAlt": "Imagen ilustrativa de Cemento Argos Blanco 40 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 6,
    "name": "Cemento Tipo I Gris 50 kg",
    "category": "Cementos y morteros",
    "price": 32600,
    "stock": 120,
    "unit": "saco",
    "icon": "▰",
    "featured": true,
    "store": "Easy",
    "sourceProduct": "Cemento Tipo I gris x50 kg",
    "description": "Cemento gris Tipo I para obras generales, mampostería y mezclas en sitio.",
    "priceSource": 32600,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/cemento2.jpg",
    "imageAlt": "Imagen ilustrativa de Cemento Tipo I Gris 50 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 7,
    "name": "Cemento Cemex Uso General 50 kg",
    "category": "Cementos y morteros",
    "price": 35000,
    "stock": 85,
    "unit": "saco",
    "icon": "▰",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Cemento gris Tp1 Cemex Usogeneral50K",
    "description": "Saco de cemento Cemex para mezclas y trabajos de construcción general.",
    "priceSource": 35000,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/cemento5.jpg",
    "imageAlt": "Imagen ilustrativa de Cemento Cemex Uso General 50 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 8,
    "name": "Sika 101 Mortero Plus Gris 50 kg",
    "category": "Cementos y morteros",
    "price": 242200,
    "stock": 24,
    "unit": "saco",
    "icon": "◇",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Recubrimiento impermeable 101 Mortero Plus gris x50kg Sika",
    "description": "Mortero impermeable para protección de superficies en contacto con humedad.",
    "priceSource": 242200,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/sika.webp",
    "imageAlt": "Imagen ilustrativa de Sika 101 Mortero Plus Gris 50 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 9,
    "name": "Pegante Cerámico Topex Gris 25 kg",
    "category": "Acabados y adhesivos",
    "price": 31700,
    "stock": 130,
    "unit": "saco",
    "icon": "◇",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Pegante Cerámico Topex Gris 25kg",
    "description": "Adhesivo para instalación de cerámica y enchapes interiores.",
    "priceSource": 31700,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/pegante.jpg",
    "imageAlt": "Imagen ilustrativa de Pegante Cerámico Topex Gris 25 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 10,
    "name": "Mortero Impermeable Topex Gris 25 kg",
    "category": "Acabados y adhesivos",
    "price": 53900,
    "stock": 65,
    "unit": "saco",
    "icon": "◇",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Mortero Impermeable Gris 25 Kg Topex",
    "description": "Mortero para impermeabilizar y nivelar zonas expuestas a humedad.",
    "priceSource": 53900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/mortero.jpg",
    "imageAlt": "Imagen ilustrativa de Mortero Impermeable Topex Gris 25 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 11,
    "name": "Masilla Supermastick Max 28 kg",
    "category": "Acabados y adhesivos",
    "price": 64900,
    "stock": 45,
    "unit": "cuñete",
    "icon": "◨",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Masilla Supermastick Max Cuñete x28 Kg",
    "description": "Masilla lista para acabados, resanes y juntas en proyectos livianos.",
    "priceSource": 64900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/masilla.webp",
    "imageAlt": "Imagen ilustrativa de Masilla Supermastick Max 28 kg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 12,
    "name": "Pintura Interior Techos Blanco 1 galón",
    "category": "Pinturas",
    "price": 34900,
    "stock": 55,
    "unit": "galón",
    "icon": "◨",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Pintura para Interior Techos Blanco Kolor 1 galón",
    "description": "Pintura blanca para interiores y techos con buen rendimiento en obra.",
    "priceSource": 34900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/PinturaBlanca.jpg",
    "imageAlt": "Imagen ilustrativa de Pintura Interior Techos Blanco 1 galón",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 13,
    "name": "Pintura Fachada Topex Blanco 1 galón",
    "category": "Pinturas",
    "price": 80900,
    "stock": 46,
    "unit": "galón",
    "icon": "◨",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Pintura Topex Para Fachadas Blanco 1 Galón",
    "description": "Pintura para fachadas y exteriores con acabado blanco.",
    "priceSource": 80900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/pintura.webp",
    "imageAlt": "Imagen ilustrativa de Pintura Fachada Topex Blanco 1 galón",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 14,
    "name": "Pintura Acrílica Alta Asepsia Blanco 1 galón",
    "category": "Pinturas",
    "price": 136900,
    "stock": 30,
    "unit": "galón",
    "icon": "◨",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Pintura Acrílica Alta Asepsia Blanco Galón",
    "description": "Pintura acrílica blanca recomendada para espacios que requieren limpieza frecuente.",
    "priceSource": 136900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/pintura2.jpg",
    "imageAlt": "Imagen ilustrativa de Pintura Acrílica Alta Asepsia Blanco 1 galón",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 15,
    "name": "Varilla Corrugada 1/4 pulg x 6 m",
    "category": "Acero y varillas",
    "price": 6890,
    "stock": 320,
    "unit": "unidad",
    "icon": "▱",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Varilla G-60 W 1/4-Pulg X 6M",
    "description": "Varilla de acero para amarres, refuerzos livianos y estructuras pequeñas.",
    "priceSource": 6890,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/varilla3.jpg",
    "imageAlt": "Imagen ilustrativa de Varilla Corrugada 1/4 pulg x 6 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 16,
    "name": "Varilla Corrugada 3/8 pulg x 6 m",
    "category": "Acero y varillas",
    "price": 14990,
    "stock": 240,
    "unit": "unidad",
    "icon": "▱",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Varilla G-60 W 3/8-Pulg X 6M",
    "description": "Acero corrugado de refuerzo para vigas, placas y columnas livianas.",
    "priceSource": 14990,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/Varilla.jpg",
    "imageAlt": "Imagen ilustrativa de Varilla Corrugada 3/8 pulg x 6 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 17,
    "name": "Barra Corrugada G-60 3/8 pulg x 6 m",
    "category": "Acero y varillas",
    "price": 14850,
    "stock": 210,
    "unit": "unidad",
    "icon": "▱",
    "featured": true,
    "store": "Easy",
    "sourceProduct": "Barra Corrugada G-60 3/8\" 6M",
    "description": "Barra corrugada para refuerzo estructural y trabajos de concreto armado.",
    "priceSource": 14850,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/barracorrugada.webp",
    "imageAlt": "Imagen ilustrativa de Barra Corrugada G-60 3/8 pulg x 6 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 18,
    "name": "Varilla Corrugada 1/2 pulg x 6 m",
    "category": "Acero y varillas",
    "price": 23990,
    "stock": 180,
    "unit": "unidad",
    "icon": "▱",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Varilla G-60 W 1/2pulg x6m Corrugada",
    "description": "Varilla de mayor calibre para columnas, vigas y estructuras de mayor carga.",
    "priceSource": 23990,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/varilla2.jpg",
    "imageAlt": "Imagen ilustrativa de Varilla Corrugada 1/2 pulg x 6 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 19,
    "name": "Varilla Corrugada 5/8 pulg x 6 m",
    "category": "Acero y varillas",
    "price": 38400,
    "stock": 96,
    "unit": "unidad",
    "icon": "▱",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Varilla G-60 W 5/8-Pulg X 6M",
    "description": "Acero corrugado para trabajos estructurales exigentes.",
    "priceSource": 38400,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/varilla4.webp",
    "imageAlt": "Imagen ilustrativa de Varilla Corrugada 5/8 pulg x 6 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 20,
    "name": "Tubo Sanitario PVC 4 pulg x 1 m",
    "category": "Tubería PVC",
    "price": 14850,
    "stock": 160,
    "unit": "unidad",
    "icon": "▭",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Tubo Sanitario 4' X 1M",
    "description": "Tubo PVC sanitario para instalaciones prediales y reparaciones rápidas.",
    "priceSource": 14850,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tubo2.jpg",
    "imageAlt": "Imagen ilustrativa de Tubo Sanitario PVC 4 pulg x 1 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 21,
    "name": "Tubo Sanitario PVC 4 pulg x 6 m Pavco",
    "category": "Tubería PVC",
    "price": 95900,
    "stock": 80,
    "unit": "unidad",
    "icon": "▭",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Tubo Sanitario 4' X 6 Metros",
    "description": "Tubería sanitaria de 6 metros para aguas servidas, lluvia y ventilación.",
    "priceSource": 95900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tubo.jpg",
    "imageAlt": "Imagen ilustrativa de Tubo Sanitario PVC 4 pulg x 6 m Pavco",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 22,
    "name": "Tubo PVC Sanitaria 4 pulg x 6 m Gerfor",
    "category": "Tubería PVC",
    "price": 99900,
    "stock": 75,
    "unit": "unidad",
    "icon": "▭",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Tubo Pvc Sanitaria 4\" x 6 Metros Gerfor",
    "description": "Tubo Gerfor para redes sanitarias domiciliarias y comerciales.",
    "priceSource": 99900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tubo3.webp",
    "imageAlt": "Imagen ilustrativa de Tubo PVC Sanitaria 4 pulg x 6 m Gerfor",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 23,
    "name": "Tubo PVC Ventilación 4 pulg x 6 m Gerfor",
    "category": "Tubería PVC",
    "price": 92900,
    "stock": 62,
    "unit": "unidad",
    "icon": "▭",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Tubo Pvc Ventilacion 4\" x 6 Metros Gerfor",
    "description": "Tubería PVC para ventilación sanitaria en instalaciones de obra.",
    "priceSource": 92900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tubo5.webp",
    "imageAlt": "Imagen ilustrativa de Tubo PVC Ventilación 4 pulg x 6 m Gerfor",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 24,
    "name": "Tubo PVC Presión 1 1/4 pulg x 6 m",
    "category": "Tubería PVC",
    "price": 69900,
    "stock": 70,
    "unit": "unidad",
    "icon": "▭",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Tubo Pvc Presion 1.1/4\" x 6 Metros Rde 21 Gerfor",
    "description": "Tubo de presión para conducción hidráulica en redes de agua.",
    "priceSource": 69900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tubo4.jpg",
    "imageAlt": "Imagen ilustrativa de Tubo PVC Presión 1 1/4 pulg x 6 m",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 25,
    "name": "Tornillo Panel Yeso 6 x 1 pulg x 500 und",
    "category": "Fijaciones",
    "price": 13900,
    "stock": 210,
    "unit": "caja",
    "icon": "⌁",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Tornillo Panel Yeso Punta Aguda 6x1Pg 500 Und Fixser",
    "description": "Tornillos para instalación de drywall, panel yeso y perfilería liviana.",
    "priceSource": 13900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tornillo.webp",
    "imageAlt": "Imagen ilustrativa de Tornillo Panel Yeso 6 x 1 pulg x 500 und",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 26,
    "name": "Tornillo Drywall 6 x 1 pulg x 500 und",
    "category": "Fijaciones",
    "price": 21990,
    "stock": 185,
    "unit": "caja",
    "icon": "⌁",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Tornillo Drywall 6x1Pg 500U",
    "description": "Caja de tornillos drywall para montaje de paneles y estructuras interiores.",
    "priceSource": 21990,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tornillo2.webp",
    "imageAlt": "Imagen ilustrativa de Tornillo Drywall 6 x 1 pulg x 500 und",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 27,
    "name": "Tornillo Drywall 6 x 1 1/4 pulg x 500 und",
    "category": "Fijaciones",
    "price": 27990,
    "stock": 160,
    "unit": "caja",
    "icon": "⌁",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Tornillo Drywall 6*1.1/4\" 500U",
    "description": "Tornillería para drywall y fijaciones de placa con mayor longitud.",
    "priceSource": 27990,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/tornillo3.webp",
    "imageAlt": "Imagen ilustrativa de Tornillo Drywall 6 x 1 1/4 pulg x 500 und",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 28,
    "name": "Taladro Percutor Energy 550W 1/2 pulg",
    "category": "Herramientas eléctricas",
    "price": 99900,
    "stock": 32,
    "unit": "unidad",
    "icon": "◩",
    "featured": true,
    "store": "Homecenter",
    "sourceProduct": "Taladro Percutor Atornillador 550W 13 mm 1/2 Pulgada Energy",
    "description": "Taladro percutor económico para perforación básica en obra y mantenimiento.",
    "priceSource": 99900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/taladro.webp",
    "imageAlt": "Imagen ilustrativa de Taladro Percutor Energy 550W 1/2 pulg",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 29,
    "name": "Taladro Percutor Bosch 550W con maletín",
    "category": "Herramientas eléctricas",
    "price": 268900,
    "stock": 18,
    "unit": "unidad",
    "icon": "◩",
    "featured": false,
    "store": "Homecenter",
    "sourceProduct": "Taladro Percutor 1/2 Pulgada 550W + Maletín Plástico Bosch",
    "description": "Taladro Bosch con maletín para trabajos frecuentes de perforación.",
    "priceSource": 268900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/taladro2.jpg",
    "imageAlt": "Imagen ilustrativa de Taladro Percutor Bosch 550W con maletín",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 30,
    "name": "Taladro Percutor Skil 570W 110V",
    "category": "Herramientas eléctricas",
    "price": 251990,
    "stock": 22,
    "unit": "unidad",
    "icon": "◩",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Taladro percutor 6555 570W 110V llave de mandril Skil",
    "description": "Taladro Skil con percusión para concreto, mampostería, madera y metal.",
    "priceSource": 251990,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/taladro3.webp",
    "imageAlt": "Imagen ilustrativa de Taladro Percutor Skil 570W 110V",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 31,
    "name": "Taladro Percutor Bosch 18V + batería",
    "category": "Herramientas eléctricas",
    "price": 419900,
    "stock": 15,
    "unit": "unidad",
    "icon": "◩",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Taladro percutor inalámbrico 13 mm 18V GSB 183-Li + batería",
    "description": "Taladro inalámbrico Bosch para movilidad en obra y trabajos profesionales.",
    "priceSource": 419900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/taladro4.jpg",
    "imageAlt": "Imagen ilustrativa de Taladro Percutor Bosch 18V + batería",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 32,
    "name": "Casco Seguridad Tipo I Clase E Amarillo",
    "category": "Seguridad industrial",
    "price": 16150,
    "stock": 150,
    "unit": "unidad",
    "icon": "⬟",
    "featured": true,
    "store": "Easy",
    "sourceProduct": "Casco Seguridad Tipo I Clase E Yg Amarillo",
    "description": "Casco de protección para personal de obra y visitas técnicas.",
    "priceSource": 16150,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/casco.webp",
    "imageAlt": "Imagen ilustrativa de Casco Seguridad Tipo I Clase E Amarillo",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 33,
    "name": "Guante Nylon Recubierto Nitrilo T8",
    "category": "Seguridad industrial",
    "price": 8900,
    "stock": 260,
    "unit": "par",
    "icon": "⬟",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Guante Nylon Recubierto Nitrilo T8",
    "description": "Guantes con recubrimiento de nitrilo para agarre y protección manual.",
    "priceSource": 8900,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/guante.webp",
    "imageAlt": "Imagen ilustrativa de Guante Nylon Recubierto Nitrilo T8",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 34,
    "name": "Gafas de Seguridad Transparente Workpro",
    "category": "Seguridad industrial",
    "price": 8990,
    "stock": 180,
    "unit": "unidad",
    "icon": "⬟",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Gafas de seguridad transparente Workpro",
    "description": "Lentes de seguridad para protección ocular en corte, polvo y perforación.",
    "priceSource": 8990,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/gafas.webp",
    "imageAlt": "Imagen ilustrativa de Gafas de Seguridad Transparente Workpro",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  },
  {
    "id": 35,
    "name": "Bota PVC Pantano Negra",
    "category": "Seguridad industrial",
    "price": 39890,
    "stock": 90,
    "unit": "par",
    "icon": "⬟",
    "featured": false,
    "store": "Easy",
    "sourceProduct": "Bota PVC talla 42 Pantano negro",
    "description": "Botas PVC para trabajo en zonas húmedas, barro y actividades de obra.",
    "priceSource": 39890,
    "checkedAt": "2026-04-25",
    "sourceNote": "Precio público de referencia consultado en tienda online; puede cambiar por ciudad, stock o promoción.",
    "image": "assets/products/bota.jpg",
    "imageAlt": "Imagen ilustrativa de Bota PVC Pantano Negra",
    "imageSource": "Ilustración vectorial local de ContruRapid, inspirada en imágenes públicas de ferretería y construcción."
  }
];

const state = {
  cart: JSON.parse(localStorage.getItem("contrurapid_cart")) || [],
  category: "todos",
  store: "todos",
  search: "",
  sort: "destacado"
};

const currency = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});

const selectors = {
  productGrid: document.querySelector("#productGrid"),
  categoryFilter: document.querySelector("#categoryFilter"),
  storeFilter: document.querySelector("#storeFilter"),
  categoryPills: document.querySelector("#categoryPills"),
  searchInput: document.querySelector("#searchInput"),
  sortFilter: document.querySelector("#sortFilter"),
  cartItems: document.querySelector("#cartItems"),
  checkoutItems: document.querySelector("#checkoutItems"),
  cartCount: document.querySelector("#cartCount"),
  subtotalText: document.querySelector("#subtotalText"),
  shippingText: document.querySelector("#shippingText"),
  taxText: document.querySelector("#taxText"),
  totalText: document.querySelector("#totalText"),
  checkoutTotal: document.querySelector("#checkoutTotal"),
  paymentForm: document.querySelector("#paymentForm"),
  clearCart: document.querySelector("#clearCart"),
  toast: document.querySelector("#toast"),
  orderResult: document.querySelector("#orderResult"),
  cardFields: document.querySelector("#cardFields"),
  navToggle: document.querySelector(".nav-toggle"),
  mainNav: document.querySelector("#mainNav"),
  contactForm: document.querySelector("#contactForm")
};

function saveCart() {
  localStorage.setItem("contrurapid_cart", JSON.stringify(state.cart));
}

function showToast(message) {
  selectors.toast.textContent = message;
  selectors.toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => selectors.toast.classList.remove("show"), 2500);
}

function getCategories() {
  return ["todos", ...new Set(products.map(product => product.category))];
}

function getStores() {
  return ["todos", ...new Set(products.map(product => product.store))];
}

function renderStores() {
  if (!selectors.storeFilter) return;
  const stores = getStores();
  selectors.storeFilter.innerHTML = stores
    .map(store => `<option value="${store}">${store === "todos" ? "Todos" : store}</option>`)
    .join("");
  selectors.storeFilter.value = state.store;
}

function renderCategories() {
  const categories = getCategories();
  selectors.categoryFilter.innerHTML = categories
    .map(category => `<option value="${category}">${category === "todos" ? "Todas" : category}</option>`)
    .join("");

  selectors.categoryPills.innerHTML = categories
    .map(category => `
      <button type="button" class="${state.category === category ? "active" : ""}" data-category="${category}">
        ${category === "todos" ? "Todos" : category}
      </button>
    `)
    .join("");
}

function getFilteredProducts() {
  const normalizedSearch = state.search.trim().toLowerCase();
  let list = products.filter(product => {
    const matchesCategory = state.category === "todos" || product.category === state.category;
    const matchesStore = state.store === "todos" || product.store === state.store;
    const matchesSearch = [product.name, product.category, product.store, product.sourceProduct, product.description]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch);
    return matchesCategory && matchesStore && matchesSearch;
  });

  const sorters = {
    "precio-asc": (a, b) => a.price - b.price,
    "precio-desc": (a, b) => b.price - a.price,
    nombre: (a, b) => a.name.localeCompare(b.name),
    proveedor: (a, b) => a.store.localeCompare(b.store) || a.name.localeCompare(b.name),
    destacado: (a, b) => Number(b.featured) - Number(a.featured)
  };

  return list.sort(sorters[state.sort]);
}

function renderProducts() {
  const filtered = getFilteredProducts();
  if (!filtered.length) {
    selectors.productGrid.innerHTML = `<div class="empty-state">No encontramos productos con esos filtros.</div>`;
    return;
  }

  selectors.productGrid.innerHTML = filtered.map(product => `
    <article class="product-card reveal visible">
      <div class="product-media">
        <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" />
        <span class="product-icon-fallback">${product.icon}</span>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span class="tag">${product.category}</span>
          <span class="stock">Stock: ${product.stock}</span>
        </div>
        <div class="source-row">
          <span class="product-source">Ref. ${product.store}</span>
          <span class="unit-pill">${product.unit}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p class="reference-price">Producto base: ${product.sourceProduct}</p>
        <div class="product-meta">
          <span class="price">${currency.format(product.price)}</span>
          <button class="btn btn-primary" type="button" data-add="${product.id}">Agregar</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const existing = state.cart.find(item => item.id === productId);

  if (existing) {
    existing.qty = Math.min(existing.qty + 1, product.stock);
  } else {
    state.cart.push({ id: product.id, qty: 1 });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} agregado al carrito`);
}

function updateQty(productId, direction) {
  const product = products.find(item => item.id === productId);
  const item = state.cart.find(cartItem => cartItem.id === productId);
  if (!item) return;

  item.qty += direction;
  if (item.qty < 1) {
    state.cart = state.cart.filter(cartItem => cartItem.id !== productId);
  }
  if (product && item.qty > product.stock) {
    item.qty = product.stock;
    showToast("Cantidad ajustada al stock disponible");
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
  showToast("Producto eliminado del carrito");
}

function getCartDetails() {
  return state.cart.map(cartItem => {
    const product = products.find(item => item.id === cartItem.id);
    return { ...product, qty: cartItem.qty, lineTotal: product.price * cartItem.qty };
  });
}

function getTotals() {
  const items = getCartDetails();
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal > 350000 || subtotal === 0 ? 0 : 18000;
  const tax = Math.round(subtotal * 0.19);
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

function renderCart() {
  const details = getCartDetails();
  const totals = getTotals();
  const quantity = state.cart.reduce((sum, item) => sum + item.qty, 0);

  selectors.cartCount.textContent = quantity;
  selectors.subtotalText.textContent = currency.format(totals.subtotal);
  selectors.shippingText.textContent = totals.shipping ? currency.format(totals.shipping) : "Gratis";
  selectors.taxText.textContent = currency.format(totals.tax);
  selectors.totalText.textContent = currency.format(totals.total);
  selectors.checkoutTotal.textContent = currency.format(totals.total);

  if (!details.length) {
    selectors.cartItems.innerHTML = `<div class="empty-state">Tu carrito está vacío. Agrega productos desde el catálogo.</div>`;
    selectors.checkoutItems.innerHTML = `<div class="empty-state">Sin productos para pagar.</div>`;
    return;
  }

  selectors.cartItems.innerHTML = details.map(item => `
    <article class="cart-item">
      <img class="cart-thumb" src="${item.image}" alt="${item.imageAlt}" loading="lazy" />
      <div>
        <h4>${item.name}</h4>
        <p>${item.category} · Ref. ${item.store} · ${currency.format(item.price)} c/u</p>
        <button class="remove-btn" type="button" data-remove="${item.id}">Eliminar</button>
      </div>
      <div>
        <div class="qty-control" aria-label="Cambiar cantidad de ${item.name}">
          <button type="button" data-dec="${item.id}">−</button>
          <strong>${item.qty}</strong>
          <button type="button" data-inc="${item.id}">+</button>
        </div>
        <p><strong>${currency.format(item.lineTotal)}</strong></p>
      </div>
    </article>
  `).join("");

  selectors.checkoutItems.innerHTML = details.map(item => `
    <article class="checkout-item">
      <img class="checkout-thumb" src="${item.image}" alt="${item.imageAlt}" loading="lazy" />
      <div>
        <h4>${item.name}</h4>
        <p>${item.qty} unidad(es)</p>
      </div>
      <strong>${currency.format(item.lineTotal)}</strong>
    </article>
  `).join("");
}

function handlePayment(event) {
  event.preventDefault();
  const totals = getTotals();
  const details = getCartDetails();

  if (!details.length) {
    showToast("Agrega productos antes de pagar");
    return;
  }

  const form = new FormData(event.currentTarget);
  const method = form.get("paymentMethod");
  const orderId = `CR-${Date.now().toString().slice(-6)}`;
  const orders = JSON.parse(localStorage.getItem("contrurapid_orders")) || [];

  const order = {
    orderId,
    customerName: form.get("customerName"),
    customerEmail: form.get("customerEmail"),
    customerPhone: form.get("customerPhone"),
    deliveryCity: form.get("deliveryCity"),
    deliveryAddress: form.get("deliveryAddress"),
    paymentMethod: method,
    status: method === "Contraentrega" ? "Pendiente contraentrega" : "Pago aprobado demo",
    items: details,
    totals,
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  localStorage.setItem("contrurapid_orders", JSON.stringify(orders));
  selectors.orderResult.classList.add("show");
  selectors.orderResult.innerHTML = `
    <strong>Orden ${orderId} creada.</strong><br>
    Método: ${method}. Total: ${currency.format(totals.total)}.<br>
    Estado: ${order.status}.
  `;
  state.cart = [];
  saveCart();
  renderCart();
  showToast("Pago simulado correctamente");
  event.currentTarget.reset();
}

function initEvents() {
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    const inc = event.target.closest("[data-inc]");
    const dec = event.target.closest("[data-dec]");
    const remove = event.target.closest("[data-remove]");
    const categoryButton = event.target.closest("[data-category]");

    if (add) addToCart(Number(add.dataset.add));
    if (inc) updateQty(Number(inc.dataset.inc), 1);
    if (dec) updateQty(Number(dec.dataset.dec), -1);
    if (remove) removeFromCart(Number(remove.dataset.remove));
    if (categoryButton) {
      state.category = categoryButton.dataset.category;
      selectors.categoryFilter.value = state.category;
      renderCategories();
      renderProducts();
    }
  });

  selectors.searchInput.addEventListener("input", event => {
    state.search = event.target.value;
    renderProducts();
  });

  selectors.categoryFilter.addEventListener("change", event => {
    state.category = event.target.value;
    renderCategories();
    renderProducts();
  });

  selectors.storeFilter.addEventListener("change", event => {
    state.store = event.target.value;
    renderProducts();
  });

  selectors.sortFilter.addEventListener("change", event => {
    state.sort = event.target.value;
    renderProducts();
  });

  selectors.clearCart.addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast("Carrito vaciado");
  });

  selectors.paymentForm.addEventListener("submit", handlePayment);

  selectors.paymentForm.addEventListener("change", event => {
    if (event.target.name === "paymentMethod") {
      selectors.cardFields.style.display = event.target.value === "Tarjeta" ? "block" : "none";
    }
  });

  selectors.contactForm.addEventListener("submit", event => {
    event.preventDefault();
    event.currentTarget.reset();
    showToast("Mensaje enviado en modo demo");
  });

  selectors.navToggle.addEventListener("click", () => {
    const isOpen = selectors.mainNav.classList.toggle("open");
    selectors.navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  selectors.mainNav.addEventListener("click", event => {
    if (event.target.tagName === "A") {
      selectors.mainNav.classList.remove("open");
      selectors.navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
}

function init() {
  document.querySelector("#year").textContent = new Date().getFullYear();
  renderCategories();
  renderStores();
  renderProducts();
  renderCart();
  initEvents();
  revealOnScroll();
}

document.addEventListener("DOMContentLoaded", init);
