-- customers
INSERT INTO customers (id, full_name, email, city, newsletter) VALUES
  (1, 'Jimena Gil', 'jimena.gil@example.com', 'Madrid', 1),
  (2, 'Ariadna Calzado', 'ariadna.calzado@example.com', 'Barcelona', 0),
  (3, 'Sofía Rodríguez', 'sofia.rodriguez@example.com', 'Porto', 1),
  (4, 'Patricia Martínez', 'patricia.martinez@example.com', 'Madrid', 0);

-- stores
INSERT INTO stores (id, name, city, address, hours, opens_sunday, image) VALUES
  (1, 'JAPS Madrid', 'Madrid', 'Calle de Serrano 46', 'Monday to Friday: 10:00 - 20:30. Saturday: 11:00 - 21:00. Sunday: closed', 0, 'images/madrid-store.jpg'),
  (2, 'JAPS Barcelona', 'Barcelona', 'Carrer de Verdi 8', 'Tuesday to Saturday: 11:00 - 20:00. Sunday and Monday: closed', 0, 'images/barcelona-store.jpg'),
  (3, 'JAPS Porto', 'Porto', 'Rua de Cedofeita 220', 'Monday to Saturday: 10:00 - 19:00. Sunday: closed', 0, 'images/porto-store.jpg');

-- garments
INSERT INTO garments (id, name, category, price, material, in_stock, image) VALUES
  (1, 'The Silk Camisole', 'shirts', 120, 'Washed black silk with lace and beadwork', 1, 'images/oxford-shirt.jpg'),
  (2, 'The Sequin Shirt', 'shirts', 110, 'Matte black sequins on a soft viscose base', 1, 'images/sequin-shirt.jpg'),
  (3, 'The Slip Dress', 'dresses', 130, 'Washed black silk with French lace', 1, 'images/slip-dress.jpg'),
  (4, 'The Smock Dress', 'dresses', 115, 'Printed cotton voile', 1, 'images/smock-dress.jpg'),
  (5, 'The Scallop Knit Dress', 'dresses', 125, 'Cream cotton knit with open ladder stitches', 1, 'images/scallop-knit-dress.jpg'),
  (6, 'The Ikat Skirt', 'skirts', 110, 'Printed viscose crêpe', 1, 'images/ikat-skirt.jpg'),
  (7, 'The Suede Skirt', 'skirts', 295, 'Tobacco suede from a tannery in Ubrique', 0, 'images/suede-skirt.jpg'),
  (8, 'The Tweed Jacket', 'jackets', 290, 'Oatmeal tweed with a dark velvet collar', 1, 'images/look-01-tweed-suit.jpg'),
  (9, 'The Tailored Jacket', 'jackets', 265, 'Cream wool in a half lining', 1, 'images/look-02-cream-suit.jpg'),
  (10, 'The Check Trench Jacket', 'jackets', 245, 'Shower-proof waxed cotton check', 1, 'images/check-trench-jacket.jpg'),
  (11, 'The Cropped Navy Jacket', 'jackets', 240, 'Navy wool bouclé', 1, 'images/cropped-navy-jacket.jpg'),
  (12, 'The Puff-Sleeve Jacket', 'jackets', 260, 'Grey wool flannel', 1, 'images/puff-sleeve-jacket.jpg'),
  (13, 'The Pleated Trouser', 'trousers', 135, 'Chocolate Italian wool', 1, 'images/pleated-trouser.jpg'),
  (14, 'The Check Trouser', 'trousers', 145, 'Brown and black check wool flannel', 1, 'images/check-trouser.jpg'),
  (15, 'The Stripe Trouser', 'trousers', 120, 'Olive and brown ticking stripe in heavy cotton', 1, 'images/stripe-trouser.jpg'),
  (16, 'The Pinstripe Trouser', 'trousers', 140, 'Black wool twill with a rust pinstripe', 1, 'images/pinstripe-trouser.jpg'),
  (17, 'The Draped Trouser', 'trousers', 165, 'Black crêpe', 0, 'images/draped-trouser.jpg'),
  (18, 'The Suede Ballet Flat in Paprika', 'shoes', 125, 'Paprika suede with a pink leather lining', 1, 'images/ballet-flat-paprika.jpg'),
  (19, 'The Suede Ballet Flat in Olive', 'shoes', 125, 'Olive suede with a pink leather lining', 1, 'images/ballet-flat-olive.jpg'),
  (20, 'The Leather Shoulder Bag', 'bags', 195, 'Chocolate calf leather with white saddle stitching', 1, 'images/leather-handbag.jpg');

-- looks
INSERT INTO looks (id, title, season, description, published, image) VALUES
  (1, 'Look 01 - Tweed jacket and wide trouser', 'autumn-2026', 'The Tweed Jacket in oatmeal, cut close through the waist and fastened high with a dark velvet collar, over the Pleated Trouser in the same cloth.', 1, 'images/look-01-tweed-suit.jpg'),
  (2, 'Look 02 - Cream suit, worn open', 'autumn-2026', 'The Tailored Jacket in cream, nipped at the waist and left open over bare skin, with wide trousers in the same cloth breaking over black loafers.', 1, 'images/look-02-cream-suit.jpg'),
  (3, 'Spring 2026 collage', 'spring-2026', 'The previous season, shot in Cádiz. Every piece from this shoot has now sold out.', 1, 'images/spring-2026-collage.jpg');

-- fabrics
INSERT INTO fabrics (id, name, origin, gsm, organic) VALUES
  (1, 'Chocolate Italian wool', 'Italy', 380, 0),
  (2, 'Oatmeal tweed', 'Spain', 450, 0),
  (3, 'Washed black silk', 'Italy', 70, 0),
  (4, 'Printed cotton voile', 'Portugal', 80, 1);

-- workshops
INSERT INTO workshops (id, name, city, employees, family_run) VALUES
  (1, 'Family workshop near Porto', 'Porto', 18, 1),
  (2, 'Madrid pattern room', 'Madrid', 6, 0);

-- orders
INSERT INTO orders (id, customer_id, status, country, total) VALUES
  (1, 1, 'paid', 'Spain', 245),
  (2, 3, 'shipped', 'Portugal', 265),
  (3, 2, 'pending', 'Spain', 120);

-- order_items
INSERT INTO order_items (id, order_id, garment_id, quantity, size) VALUES
  (1, 1, 10, 1, 'M'),
  (2, 2, 3, 1, 'S'),
  (3, 2, 13, 1, 'S'),
  (4, 3, 1, 1, 'XS');

-- repairs
INSERT INTO repairs (id, customer_id, store_id, description, status) VALUES
  (1, 2, 1, 'Replace a missing button on the Tweed Jacket', 'received'),
  (2, 4, 3, 'Take in the waist of the Pleated Trouser', 'done');

-- reviews
INSERT INTO reviews (id, garment_id, author, rating, comment) VALUES
  (1, 3, 'Jimena Gil', 5, 'It falls exactly as it looks in the photo.'),
  (2, 10, 'Sofía Rodríguez', 4, 'Keeps off a shower. The belt is a little long.'),
  (3, 13, 'Ariadna Calzado', 5, 'The pleats hold their shape after a day of wear.'),
  (4, 1, 'Patricia Martínez', 4, 'Lovely beadwork, and it does take a while to finish.');

-- Demo users for authentication and authorization tests
INSERT INTO users (id, name, email, password_hash, role) VALUES
  (1, 'JAPS Admin', 'admin@japs.example', '$2b$10$kJ2L.anSonEJu06TKN0qV.NS21l2FEWY16JvqM1sR7ak1az4yNv2y', 'admin'),
  (2, 'JAPS Customer', 'customer@japs.example', '$2b$10$ik70fDrM6sDzHPfoMk/VoOq2396AMKckZaYnX2qJ21qKGff1nRrea', 'customer');