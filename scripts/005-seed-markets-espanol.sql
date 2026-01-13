-- Seed markets en español para testing
-- Ejecutar después de 001-create-schema.sql y 003-advanced-markets-schema.sql

-- Crear usuario de prueba si no existe
INSERT INTO users (wallet_address, username, display_name)
VALUES ('0x0000000000000000000000000000000000000001', 'admin', 'Admin HornyBets')
ON CONFLICT (wallet_address) DO NOTHING;

-- Obtener IDs de usuario admin y categorías
DO $$
DECLARE
  admin_id UUID;
  politics_id UUID;
  sports_id UUID;
  crypto_id UUID;
  tech_id UUID;
  econ_id UUID;
  entertainment_id UUID;
BEGIN
  SELECT id INTO admin_id FROM users WHERE wallet_address = '0x0000000000000000000000000000000000000001';
  SELECT id INTO politics_id FROM categories WHERE slug = 'politics';
  SELECT id INTO sports_id FROM categories WHERE slug = 'sports';
  SELECT id INTO crypto_id FROM categories WHERE slug = 'crypto';
  SELECT id INTO tech_id FROM categories WHERE slug = 'technology';
  SELECT id INTO econ_id FROM categories WHERE slug = 'economics';
  SELECT id INTO entertainment_id FROM categories WHERE slug = 'entertainment';

  -- Insertar mercados de ejemplo en español
  INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
  VALUES
    -- Política
    ('¿Ganará el partido X las elecciones presidenciales de 2026?',
     'Se resuelve SÍ si el partido X gana las elecciones presidenciales de 2026 según los resultados oficiales del organismo electoral.',
     politics_id, admin_id, 'Organismo Electoral Oficial', '2026-12-31', 'active', 0.45, 0.55, 234500, 89000, 'binary'),
    
    ('¿Aprobará el Congreso la reforma tributaria antes de junio 2026?',
     'Se resuelve SÍ si el Congreso aprueba y el presidente promulga la reforma tributaria propuesta antes del 30 de junio de 2026.',
     politics_id, admin_id, 'Registro Oficial del Congreso', '2026-06-30', 'active', 0.38, 0.62, 156000, 67000, 'binary'),

    -- Deportes
    ('¿Ganará Argentina la Copa América 2026?',
     'Se resuelve SÍ si Argentina es declarada campeona de la Copa América 2026 según la CONMEBOL.',
     sports_id, admin_id, 'CONMEBOL Oficial', '2026-07-15', 'active', 0.52, 0.48, 445000, 189000, 'binary'),
    
    ('¿Messi anotará más de 25 goles en la temporada 2025-26?',
     'Se resuelve SÍ si Lionel Messi anota más de 25 goles en competiciones oficiales durante la temporada 2025-2026.',
     sports_id, admin_id, 'Estadísticas Oficiales FIFA', '2026-06-30', 'active', 0.65, 0.35, 312000, 134000, 'binary'),
    
    ('¿Real Madrid ganará la Champions League 2025-26?',
     'Se resuelve SÍ si el Real Madrid es declarado campeón de la UEFA Champions League 2025-2026.',
     sports_id, admin_id, 'UEFA Oficial', '2026-06-01', 'active', 0.42, 0.58, 567000, 234000, 'binary'),

    -- Crypto
    ('¿Bitcoin superará los $100,000 antes de diciembre 2026?',
     'Se resuelve SÍ si Bitcoin (BTC) cotiza a $100,000 USD o más en cualquier exchange principal (Binance, Coinbase, Kraken) antes del 31 de diciembre de 2026.',
     crypto_id, admin_id, 'CoinGecko - Datos de Precio', '2026-12-31', 'active', 0.58, 0.42, 789000, 345000, 'binary'),
    
    ('¿Ethereum superará a Bitcoin en capitalización de mercado en 2026?',
     'Se resuelve SÍ si la capitalización de mercado de Ethereum supera la de Bitcoin en cualquier momento durante 2026.',
     crypto_id, admin_id, 'CoinMarketCap', '2026-12-31', 'active', 0.28, 0.72, 234000, 112000, 'binary'),
    
    ('¿Solana alcanzará los $300 antes de julio 2026?',
     'Se resuelve SÍ si Solana (SOL) cotiza a $300 USD o más en cualquier exchange principal antes del 1 de julio de 2026.',
     crypto_id, admin_id, 'CoinGecko', '2026-07-01', 'active', 0.35, 0.65, 445000, 189000, 'binary'),

    -- Tecnología
    ('¿Apple lanzará el iPhone 18 Pro antes de septiembre 2026?',
     'Se resuelve SÍ si Apple anuncia oficialmente y pone a la venta el iPhone 18 Pro antes del 30 de septiembre de 2026.',
     tech_id, admin_id, 'Apple - Anuncios Oficiales', '2026-09-30', 'active', 0.72, 0.28, 345000, 156000, 'binary'),
    
    ('¿OpenAI lanzará GPT-5 antes de junio 2026?',
     'Se resuelve SÍ si OpenAI anuncia públicamente y hace disponible (API o ChatGPT) un modelo oficialmente llamado GPT-5 antes del 1 de junio de 2026.',
     tech_id, admin_id, 'OpenAI Blog Oficial', '2026-06-01', 'active', 0.68, 0.32, 512000, 234000, 'binary'),
    
    ('¿Tesla lanzará el Cybertruck en producción masiva en 2026?',
     'Se resuelve SÍ si Tesla entrega más de 10,000 unidades del Cybertruck a clientes durante 2026.',
     tech_id, admin_id, 'Tesla - Reportes Oficiales', '2026-12-31', 'active', 0.55, 0.45, 278000, 134000, 'binary'),

    -- Economía
    ('¿El dólar superará los $1,100 pesos mexicanos en 2026?',
     'Se resuelve SÍ si el tipo de cambio USD/MXN supera $1,100 en cualquier momento durante 2026 según el Banco de México.',
     econ_id, admin_id, 'Banco de México', '2026-12-31', 'active', 0.42, 0.58, 456000, 189000, 'binary'),
    
    ('¿La inflación en Argentina bajará por debajo del 50% anual en 2026?',
     'Se resuelve SÍ si la inflación anual de Argentina (según INDEC) cae por debajo del 50% en cualquier mes de 2026.',
     econ_id, admin_id, 'INDEC - Estadísticas Oficiales', '2026-12-31', 'active', 0.25, 0.75, 234000, 112000, 'binary'),
    
    ('¿El precio del petróleo superará los $100 por barril en 2026?',
     'Se resuelve SÍ si el precio del petróleo Brent supera los $100 USD por barril en cualquier momento durante 2026.',
     econ_id, admin_id, 'Datos de Mercado Petrolero', '2026-12-31', 'active', 0.38, 0.62, 345000, 156000, 'binary'),

    -- Entretenimiento
    ('¿Bad Bunny ganará un Grammy en 2026?',
     'Se resuelve SÍ si Bad Bunny gana al menos un premio Grammy en la ceremonia de 2026.',
     entertainment_id, admin_id, 'Grammy Awards Oficial', '2026-02-15', 'active', 0.48, 0.52, 189000, 89000, 'binary'),
    
    ('¿La nueva temporada de Stranger Things se estrenará antes de diciembre 2026?',
     'Se resuelve SÍ si Netflix estrena oficialmente la nueva temporada de Stranger Things antes del 31 de diciembre de 2026.',
     entertainment_id, admin_id, 'Netflix - Anuncios Oficiales', '2026-12-31', 'active', 0.65, 0.35, 234000, 112000, 'binary'),

    -- Mercados tipo Escalera (Ladder)
    ('¿A qué precio cerrará Bitcoin el viernes 31 de enero de 2026?',
     'Se resuelve según el precio de cierre de BTC/USD en Coinbase el viernes 31 de enero de 2026 a las 23:59 UTC.',
     crypto_id, admin_id, 'Coinbase - Precio de Cierre', '2026-01-31', 'active', 0.50, 0.50, 345000, 156000, 'ladder'),
    
    ('¿Cuántos goles anotará Messi en la temporada 2025-26?',
     'Se resuelve según el total de goles oficiales anotados por Lionel Messi en todas las competiciones durante la temporada 2025-2026.',
     sports_id, admin_id, 'Estadísticas Oficiales FIFA', '2026-06-30', 'active', 0.50, 0.50, 278000, 134000, 'ladder'),

    -- Mercados tipo Closest Wins
    ('¿Cuántos espectadores tendrá el Super Bowl 2026?',
     'El ticket más cercano al número real de espectadores gana todo el pozo. Se resuelve según datos oficiales de la NFL.',
     sports_id, admin_id, 'NFL - Estadísticas Oficiales', '2026-02-15', 'active', 0.50, 0.50, 189000, 89000, 'closest_wins'),
    
    ('¿Cuántos millones de usuarios tendrá ChatGPT a finales de 2026?',
     'El ticket más cercano al número real de usuarios activos mensuales de ChatGPT a diciembre 2026 gana todo el pozo.',
     tech_id, admin_id, 'OpenAI - Reportes Oficiales', '2026-12-31', 'active', 0.50, 0.50, 234000, 112000, 'closest_wins'),

    -- Mercados Flash (cortos)
    ('¿Bitcoin subirá en los próximos 30 minutos?',
     'Se resuelve SÍ si el precio de BTC sube desde el precio actual en los próximos 30 minutos.',
     crypto_id, admin_id, 'Coinbase - Precio en Tiempo Real', NOW() + INTERVAL '30 minutes', 'active', 0.52, 0.48, 12500, 5600, 'flash'),
    
    ('¿Habrá tweet de Elon Musk antes de las 6pm hoy?',
     'Se resuelve SÍ si Elon Musk publica al menos un tweet en su cuenta oficial antes de las 6pm hora del este.',
     entertainment_id, admin_id, 'Twitter/X Oficial', CURRENT_DATE + INTERVAL '18 hours', 'active', 0.45, 0.55, 8900, 4200, 'flash');

  -- Crear opciones para mercados tipo Escalera
  -- Para el mercado de Bitcoin precio
  INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
  SELECT id, '< $80,000', NULL, 80000, 0.15, 0 FROM markets WHERE title LIKE '%precio cerrará Bitcoin%' LIMIT 1
  UNION ALL
  SELECT id, '$80,000 - $90,000', 80000, 90000, 0.20, 1 FROM markets WHERE title LIKE '%precio cerrará Bitcoin%' LIMIT 1
  UNION ALL
  SELECT id, '$90,000 - $100,000', 90000, 100000, 0.25, 2 FROM markets WHERE title LIKE '%precio cerrará Bitcoin%' LIMIT 1
  UNION ALL
  SELECT id, '$100,000 - $110,000', 100000, 110000, 0.25, 3 FROM markets WHERE title LIKE '%precio cerrará Bitcoin%' LIMIT 1
  UNION ALL
  SELECT id, '> $110,000', 110000, NULL, 0.15, 4 FROM markets WHERE title LIKE '%precio cerrará Bitcoin%' LIMIT 1;

  -- Para el mercado de goles de Messi
  INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
  SELECT id, '< 15 goles', NULL, 15, 0.10, 0 FROM markets WHERE title LIKE '%goles anotará Messi%' LIMIT 1
  UNION ALL
  SELECT id, '15 - 20 goles', 15, 20, 0.20, 1 FROM markets WHERE title LIKE '%goles anotará Messi%' LIMIT 1
  UNION ALL
  SELECT id, '20 - 25 goles', 20, 25, 0.30, 2 FROM markets WHERE title LIKE '%goles anotará Messi%' LIMIT 1
  UNION ALL
  SELECT id, '25 - 30 goles', 25, 30, 0.25, 3 FROM markets WHERE title LIKE '%goles anotará Messi%' LIMIT 1
  UNION ALL
  SELECT id, '> 30 goles', 30, NULL, 0.15, 4 FROM markets WHERE title LIKE '%goles anotará Messi%' LIMIT 1;

  -- Actualizar campos flash para mercados flash
  UPDATE markets 
  SET is_flash = TRUE, flash_duration_minutes = 30, flash_end_time = resolution_date
  WHERE title LIKE '%próximos 30 minutos%' OR title LIKE '%antes de las 6pm%';

END $$;

-- Insertar algunos tickets de ejemplo para Closest Wins (opcional)
DO $$
DECLARE
  superbowl_market_id UUID;
  chatgpt_market_id UUID;
  admin_id UUID;
BEGIN
  SELECT id INTO admin_id FROM users WHERE wallet_address = '0x0000000000000000000000000000000000000001';
  SELECT id INTO superbowl_market_id FROM markets WHERE title LIKE '%Super Bowl 2026%' LIMIT 1;
  SELECT id INTO chatgpt_market_id FROM markets WHERE title LIKE '%usuarios tendrá ChatGPT%' LIMIT 1;

  -- Tickets de ejemplo para Super Bowl
  IF superbowl_market_id IS NOT NULL THEN
    INSERT INTO closest_wins_tickets (market_id, user_id, predicted_value, ticket_price)
    VALUES
      (superbowl_market_id, admin_id, 120000000, 10),
      (superbowl_market_id, admin_id, 115000000, 10),
      (superbowl_market_id, admin_id, 125000000, 10);
  END IF;

  -- Tickets de ejemplo para ChatGPT
  IF chatgpt_market_id IS NOT NULL THEN
    INSERT INTO closest_wins_tickets (market_id, user_id, predicted_value, ticket_price)
    VALUES
      (chatgpt_market_id, admin_id, 250, 10),
      (chatgpt_market_id, admin_id, 300, 10),
      (chatgpt_market_id, admin_id, 200, 10);
  END IF;
END $$;
