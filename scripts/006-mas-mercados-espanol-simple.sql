-- Más mercados en español para la sección de mercados
-- Versión simplificada sin bloques DO - Ejecutar después de 005-seed-markets-espanol.sql

-- Obtener IDs necesarios primero (ejecuta esto primero para obtener los IDs)
-- Luego reemplaza los UUIDs en los INSERTs siguientes

-- Insertar más mercados en español
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Habrá segunda vuelta en las elecciones presidenciales 2026?',
  'Se resuelve SÍ si ningún candidato obtiene más del 50% de los votos válidos en la primera vuelta electoral de 2026.',
  c.id,
  u.id,
  'Organismo Electoral Oficial',
  '2026-11-15',
  'active',
  0.55,
  0.45,
  189000,
  78000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'politics' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Aprobarán el matrimonio igualitario en más de 5 países latinoamericanos en 2026?',
  'Se resuelve SÍ si al menos 5 países de Latinoamérica aprueban el matrimonio igualitario durante 2026.',
  c.id,
  u.id,
  'Noticias Oficiales',
  '2026-12-31',
  'active',
  0.32,
  0.68,
  134000,
  56000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'politics' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Habrá cambio de gobierno en Brasil en 2026?',
  'Se resuelve SÍ si el partido gobernante actual pierde las elecciones presidenciales de Brasil en 2026.',
  c.id,
  u.id,
  'Tribunal Superior Electoral de Brasil',
  '2026-12-31',
  'active',
  0.48,
  0.52,
  278000,
  112000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'politics' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- DEPORTES
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿España ganará la Eurocopa 2026?',
  'Se resuelve SÍ si España es declarada campeona de la UEFA Euro 2026.',
  c.id,
  u.id,
  'UEFA Oficial',
  '2026-07-15',
  'active',
  0.38,
  0.62,
  345000,
  156000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'sports' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿México llegará a cuartos de final del Mundial 2026?',
  'Se resuelve SÍ si la selección mexicana alcanza al menos los cuartos de final en el Mundial de Fútbol 2026.',
  c.id,
  u.id,
  'FIFA Oficial',
  '2026-07-15',
  'active',
  0.42,
  0.58,
  456000,
  189000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'sports' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Un equipo español ganará la Champions League 2025-26?',
  'Se resuelve SÍ si cualquier equipo español (Real Madrid, Barcelona, Atlético, etc.) gana la Champions League 2025-26.',
  c.id,
  u.id,
  'UEFA Oficial',
  '2026-06-01',
  'active',
  0.52,
  0.48,
  512000,
  234000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'sports' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Haaland anotará más de 40 goles en la Premier League 2025-26?',
  'Se resuelve SÍ si Erling Haaland anota más de 40 goles en la temporada regular de la Premier League 2025-2026.',
  c.id,
  u.id,
  'Premier League - Estadísticas Oficiales',
  '2026-05-25',
  'active',
  0.65,
  0.35,
  234000,
  112000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'sports' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Argentina ganará el Mundial 2026?',
  'Se resuelve SÍ si Argentina es declarada campeona del Mundial de Fútbol 2026 según la FIFA.',
  c.id,
  u.id,
  'FIFA Oficial',
  '2026-07-15',
  'active',
  0.28,
  0.72,
  789000,
  345000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'sports' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- CRYPTO
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Bitcoin tendrá un halving exitoso en abril 2026?',
  'Se resuelve SÍ si el halving de Bitcoin ocurre exitosamente en abril 2026 según el bloque programado.',
  c.id,
  u.id,
  'Blockchain de Bitcoin',
  '2026-04-30',
  'active',
  0.95,
  0.05,
  345000,
  156000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'crypto' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Cardano superará los $2 antes de diciembre 2026?',
  'Se resuelve SÍ si Cardano (ADA) cotiza a $2 USD o más en cualquier exchange principal antes del 31 de diciembre de 2026.',
  c.id,
  u.id,
  'CoinGecko',
  '2026-12-31',
  'active',
  0.35,
  0.65,
  189000,
  89000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'crypto' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Aparecerá un nuevo meme coin en el top 10 de market cap en 2026?',
  'Se resuelve SÍ si cualquier meme coin (DOGE, SHIB, PEPE, etc.) entra al top 10 de capitalización de mercado durante 2026.',
  c.id,
  u.id,
  'CoinMarketCap',
  '2026-12-31',
  'active',
  0.25,
  0.75,
  234000,
  112000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'crypto' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿El precio de Bitcoin será mayor a $80k en algún momento de 2026?',
  'Se resuelve SÍ si Bitcoin cotiza a $80,000 USD o más en cualquier exchange principal en cualquier momento durante 2026.',
  c.id,
  u.id,
  'CoinGecko',
  '2026-12-31',
  'active',
  0.68,
  0.32,
  567000,
  234000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'crypto' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- TECNOLOGÍA
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Google lanzará Gemini 2.0 antes de septiembre 2026?',
  'Se resuelve SÍ si Google anuncia oficialmente y lanza Gemini 2.0 (o equivalente) antes del 30 de septiembre de 2026.',
  c.id,
  u.id,
  'Google - Anuncios Oficiales',
  '2026-09-30',
  'active',
  0.58,
  0.42,
  278000,
  134000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'technology' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Meta lanzará las gafas AR de consumo masivo en 2026?',
  'Se resuelve SÍ si Meta (Facebook) lanza y entrega gafas AR de consumo masivo (no solo prototipos) durante 2026.',
  c.id,
  u.id,
  'Meta - Anuncios Oficiales',
  '2026-12-31',
  'active',
  0.32,
  0.68,
  189000,
  89000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'technology' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Microsoft superará a Apple en valor de mercado en 2026?',
  'Se resuelve SÍ si la capitalización de mercado de Microsoft supera la de Apple en cualquier momento durante 2026.',
  c.id,
  u.id,
  'Datos de Bolsa (NASDAQ/NYSE)',
  '2026-12-31',
  'active',
  0.45,
  0.55,
  345000,
  156000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'technology' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Samsung lanzará el Galaxy S26 antes de marzo 2026?',
  'Se resuelve SÍ si Samsung anuncia oficialmente y pone a la venta el Galaxy S26 antes del 31 de marzo de 2026.',
  c.id,
  u.id,
  'Samsung - Anuncios Oficiales',
  '2026-03-31',
  'active',
  0.72,
  0.28,
  234000,
  112000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'technology' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- ECONOMÍA
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿El peso mexicano se fortalecerá por debajo de $18 por dólar en 2026?',
  'Se resuelve SÍ si el tipo de cambio USD/MXN cae por debajo de $18 en cualquier momento durante 2026.',
  c.id,
  u.id,
  'Banco de México',
  '2026-12-31',
  'active',
  0.22,
  0.78,
  189000,
  89000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'economics' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Colombia reducirá su inflación por debajo del 5% anual en 2026?',
  'Se resuelve SÍ si la inflación anual de Colombia (según DANE) cae por debajo del 5% en cualquier mes de 2026.',
  c.id,
  u.id,
  'DANE - Estadísticas Oficiales',
  '2026-12-31',
  'active',
  0.35,
  0.65,
  134000,
  67000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'economics' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿El precio del oro superará los $2,500 por onza en 2026?',
  'Se resuelve SÍ si el precio del oro supera los $2,500 USD por onza en cualquier momento durante 2026.',
  c.id,
  u.id,
  'Datos de Mercado de Metales',
  '2026-12-31',
  'active',
  0.28,
  0.72,
  234000,
  112000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'economics' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- ENTERTENIMIENTO
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Taylor Swift ganará el Álbum del Año en los Grammy 2026?',
  'Se resuelve SÍ si Taylor Swift gana el premio Álbum del Año en la ceremonia de los Grammy 2026.',
  c.id,
  u.id,
  'Grammy Awards Oficial',
  '2026-02-15',
  'active',
  0.48,
  0.52,
  189000,
  89000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'entertainment' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿La película Avatar 3 recaudará más de $2 mil millones?',
  'Se resuelve SÍ si Avatar 3 recauda más de $2 mil millones de dólares en taquilla mundial durante su estreno.',
  c.id,
  u.id,
  'Box Office Mojo',
  '2026-12-31',
  'active',
  0.42,
  0.58,
  234000,
  112000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'entertainment' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Netflix superará los 300 millones de suscriptores en 2026?',
  'Se resuelve SÍ si Netflix reporta más de 300 millones de suscriptores activos en cualquier trimestre de 2026.',
  c.id,
  u.id,
  'Netflix - Reportes Trimestrales',
  '2026-12-31',
  'active',
  0.55,
  0.45,
  278000,
  134000,
  'binary'
FROM categories c, users u
WHERE c.slug = 'entertainment' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- MERCADOS TIPO ESCALERA
INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿A qué precio cerrará Ethereum el último día de 2026?',
  'Se resuelve según el precio de cierre de ETH/USD en Coinbase el 31 de diciembre de 2026 a las 23:59 UTC.',
  c.id,
  u.id,
  'Coinbase - Precio de Cierre',
  '2026-12-31',
  'active',
  0.50,
  0.50,
  345000,
  156000,
  'ladder'
FROM categories c, users u
WHERE c.slug = 'crypto' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
SELECT 
  '¿Cuántos puntos anotará LeBron James en la temporada 2025-26?',
  'Se resuelve según el total de puntos anotados por LeBron James en la temporada regular de la NBA 2025-2026.',
  c.id,
  u.id,
  'NBA - Estadísticas Oficiales',
  '2026-06-30',
  'active',
  0.50,
  0.50,
  234000,
  112000,
  'ladder'
FROM categories c, users u
WHERE c.slug = 'sports' AND u.wallet_address = '0x0000000000000000000000000000000000000001'
LIMIT 1;

-- Crear opciones para mercados tipo Escalera
INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '< $4,000', NULL, 4000, 0.15, 0
FROM markets m
WHERE m.title LIKE '%precio cerrará Ethereum%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '$4,000 - $5,000', 4000, 5000, 0.25, 1
FROM markets m
WHERE m.title LIKE '%precio cerrará Ethereum%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '$5,000 - $6,000', 5000, 6000, 0.30, 2
FROM markets m
WHERE m.title LIKE '%precio cerrará Ethereum%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '$6,000 - $7,000', 6000, 7000, 0.20, 3
FROM markets m
WHERE m.title LIKE '%precio cerrará Ethereum%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '> $7,000', 7000, NULL, 0.10, 4
FROM markets m
WHERE m.title LIKE '%precio cerrará Ethereum%' AND m.market_type = 'ladder'
LIMIT 1;

-- Opciones para puntos de LeBron
INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '< 1,500 puntos', NULL, 1500, 0.10, 0
FROM markets m
WHERE m.title LIKE '%puntos anotará LeBron%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '1,500 - 1,800 puntos', 1500, 1800, 0.25, 1
FROM markets m
WHERE m.title LIKE '%puntos anotará LeBron%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '1,800 - 2,000 puntos', 1800, 2000, 0.30, 2
FROM markets m
WHERE m.title LIKE '%puntos anotará LeBron%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '2,000 - 2,200 puntos', 2000, 2200, 0.25, 3
FROM markets m
WHERE m.title LIKE '%puntos anotará LeBron%' AND m.market_type = 'ladder'
LIMIT 1;

INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
SELECT m.id, '> 2,200 puntos', 2200, NULL, 0.10, 4
FROM markets m
WHERE m.title LIKE '%puntos anotará LeBron%' AND m.market_type = 'ladder'
LIMIT 1;
