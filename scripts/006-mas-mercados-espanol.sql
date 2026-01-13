-- Más mercados en español para la sección de mercados
-- Ejecutar después de 005-seed-markets-espanol.sql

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

  -- Insertar más mercados en español
  INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc, market_type)
  VALUES
    -- POLÍTICA (más mercados)
    ('¿Habrá segunda vuelta en las elecciones presidenciales 2026?',
     'Se resuelve SÍ si ningún candidato obtiene más del 50% de los votos válidos en la primera vuelta electoral de 2026.',
     politics_id, admin_id, 'Organismo Electoral Oficial', '2026-11-15', 'active', 0.55, 0.45, 189000, 78000, 'binary'),
    
    ('¿Aprobarán el matrimonio igualitario en más de 5 países latinoamericanos en 2026?',
     'Se resuelve SÍ si al menos 5 países de Latinoamérica aprueban el matrimonio igualitario durante 2026.',
     politics_id, admin_id, 'Noticias Oficiales', '2026-12-31', 'active', 0.32, 0.68, 134000, 56000, 'binary'),
    
    ('¿Habrá cambio de gobierno en Brasil en 2026?',
     'Se resuelve SÍ si el partido gobernante actual pierde las elecciones presidenciales de Brasil en 2026.',
     politics_id, admin_id, 'Tribunal Superior Electoral de Brasil', '2026-12-31', 'active', 0.48, 0.52, 278000, 112000, 'binary'),

    -- DEPORTES (más mercados)
    ('¿España ganará la Eurocopa 2026?',
     'Se resuelve SÍ si España es declarada campeona de la UEFA Euro 2026.',
     sports_id, admin_id, 'UEFA Oficial', '2026-07-15', 'active', 0.38, 0.62, 345000, 156000, 'binary'),
    
    ('¿México llegará a cuartos de final del Mundial 2026?',
     'Se resuelve SÍ si la selección mexicana alcanza al menos los cuartos de final en el Mundial de Fútbol 2026.',
     sports_id, admin_id, 'FIFA Oficial', '2026-07-15', 'active', 0.42, 0.58, 456000, 189000, 'binary'),
    
    ('¿Un equipo español ganará la Champions League 2025-26?',
     'Se resuelve SÍ si cualquier equipo español (Real Madrid, Barcelona, Atlético, etc.) gana la Champions League 2025-26.',
     sports_id, admin_id, 'UEFA Oficial', '2026-06-01', 'active', 0.52, 0.48, 512000, 234000, 'binary'),
    
    ('¿Haaland anotará más de 40 goles en la Premier League 2025-26?',
     'Se resuelve SÍ si Erling Haaland anota más de 40 goles en la temporada regular de la Premier League 2025-2026.',
     sports_id, admin_id, 'Premier League - Estadísticas Oficiales', '2026-05-25', 'active', 0.65, 0.35, 234000, 112000, 'binary'),
    
    ('¿Argentina ganará el Mundial 2026?',
     'Se resuelve SÍ si Argentina es declarada campeona del Mundial de Fútbol 2026 según la FIFA.',
     sports_id, admin_id, 'FIFA Oficial', '2026-07-15', 'active', 0.28, 0.72, 789000, 345000, 'binary'),

    -- CRYPTO (más mercados)
    ('¿Bitcoin tendrá un halving exitoso en abril 2026?',
     'Se resuelve SÍ si el halving de Bitcoin ocurre exitosamente en abril 2026 según el bloque programado.',
     crypto_id, admin_id, 'Blockchain de Bitcoin', '2026-04-30', 'active', 0.95, 0.05, 345000, 156000, 'binary'),
    
    ('¿Cardano superará los $2 antes de diciembre 2026?',
     'Se resuelve SÍ si Cardano (ADA) cotiza a $2 USD o más en cualquier exchange principal antes del 31 de diciembre de 2026.',
     crypto_id, admin_id, 'CoinGecko', '2026-12-31', 'active', 0.35, 0.65, 189000, 89000, 'binary'),
    
    ('¿Aparecerá un nuevo meme coin en el top 10 de market cap en 2026?',
     'Se resuelve SÍ si cualquier meme coin (DOGE, SHIB, PEPE, etc.) entra al top 10 de capitalización de mercado durante 2026.',
     crypto_id, admin_id, 'CoinMarketCap', '2026-12-31', 'active', 0.25, 0.75, 234000, 112000, 'binary'),
    
    ('¿El precio de Bitcoin será mayor a $80k en algún momento de 2026?',
     'Se resuelve SÍ si Bitcoin cotiza a $80,000 USD o más en cualquier exchange principal en cualquier momento durante 2026.',
     crypto_id, admin_id, 'CoinGecko', '2026-12-31', 'active', 0.68, 0.32, 567000, 234000, 'binary'),

    -- TECNOLOGÍA (más mercados)
    ('¿Google lanzará Gemini 2.0 antes de septiembre 2026?',
     'Se resuelve SÍ si Google anuncia oficialmente y lanza Gemini 2.0 (o equivalente) antes del 30 de septiembre de 2026.',
     tech_id, admin_id, 'Google - Anuncios Oficiales', '2026-09-30', 'active', 0.58, 0.42, 278000, 134000, 'binary'),
    
    ('¿Meta lanzará las gafas AR de consumo masivo en 2026?',
     'Se resuelve SÍ si Meta (Facebook) lanza y entrega gafas AR de consumo masivo (no solo prototipos) durante 2026.',
     tech_id, admin_id, 'Meta - Anuncios Oficiales', '2026-12-31', 'active', 0.32, 0.68, 189000, 89000, 'binary'),
    
    ('¿Microsoft superará a Apple en valor de mercado en 2026?',
     'Se resuelve SÍ si la capitalización de mercado de Microsoft supera la de Apple en cualquier momento durante 2026.',
     tech_id, admin_id, 'Datos de Bolsa (NASDAQ/NYSE)', '2026-12-31', 'active', 0.45, 0.55, 345000, 156000, 'binary'),
    
    ('¿Samsung lanzará el Galaxy S26 antes de marzo 2026?',
     'Se resuelve SÍ si Samsung anuncia oficialmente y pone a la venta el Galaxy S26 antes del 31 de marzo de 2026.',
     tech_id, admin_id, 'Samsung - Anuncios Oficiales', '2026-03-31', 'active', 0.72, 0.28, 234000, 112000, 'binary'),

    -- ECONOMÍA (más mercados)
    ('¿El peso mexicano se fortalecerá por debajo de $18 por dólar en 2026?',
     'Se resuelve SÍ si el tipo de cambio USD/MXN cae por debajo de $18 en cualquier momento durante 2026.',
     econ_id, admin_id, 'Banco de México', '2026-12-31', 'active', 0.22, 0.78, 189000, 89000, 'binary'),
    
    ('¿Colombia reducirá su inflación por debajo del 5% anual en 2026?',
     'Se resuelve SÍ si la inflación anual de Colombia (según DANE) cae por debajo del 5% en cualquier mes de 2026.',
     econ_id, admin_id, 'DANE - Estadísticas Oficiales', '2026-12-31', 'active', 0.35, 0.65, 134000, 67000, 'binary'),
    
    ('¿El precio del oro superará los $2,500 por onza en 2026?',
     'Se resuelve SÍ si el precio del oro supera los $2,500 USD por onza en cualquier momento durante 2026.',
     econ_id, admin_id, 'Datos de Mercado de Metales', '2026-12-31', 'active', 0.28, 0.72, 234000, 112000, 'binary'),

    -- ENTERTENIMIENTO (más mercados)
    ('¿Taylor Swift ganará el Álbum del Año en los Grammy 2026?',
     'Se resuelve SÍ si Taylor Swift gana el premio Álbum del Año en la ceremonia de los Grammy 2026.',
     entertainment_id, admin_id, 'Grammy Awards Oficial', '2026-02-15', 'active', 0.48, 0.52, 189000, 89000, 'binary'),
    
    ('¿La película Avatar 3 recaudará más de $2 mil millones?',
     'Se resuelve SÍ si Avatar 3 recauda más de $2 mil millones de dólares en taquilla mundial durante su estreno.',
     entertainment_id, admin_id, 'Box Office Mojo', '2026-12-31', 'active', 0.42, 0.58, 234000, 112000, 'binary'),
    
    ('¿Netflix superará los 300 millones de suscriptores en 2026?',
     'Se resuelve SÍ si Netflix reporta más de 300 millones de suscriptores activos en cualquier trimestre de 2026.',
     entertainment_id, admin_id, 'Netflix - Reportes Trimestrales', '2026-12-31', 'active', 0.55, 0.45, 278000, 134000, 'binary'),

    -- MERCADOS TIPO ESCALERA (más ejemplos)
    ('¿A qué precio cerrará Ethereum el último día de 2026?',
     'Se resuelve según el precio de cierre de ETH/USD en Coinbase el 31 de diciembre de 2026 a las 23:59 UTC.',
     crypto_id, admin_id, 'Coinbase - Precio de Cierre', '2026-12-31', 'active', 0.50, 0.50, 345000, 156000, 'ladder'),
    
    ('¿Cuántos puntos anotará LeBron James en la temporada 2025-26?',
     'Se resuelve según el total de puntos anotados por LeBron James en la temporada regular de la NBA 2025-2026.',
     sports_id, admin_id, 'NBA - Estadísticas Oficiales', '2026-06-30', 'active', 0.50, 0.50, 234000, 112000, 'ladder'),

    -- MERCADOS MULTI-OUTCOME (nuevos)
    ('¿Quién ganará las elecciones presidenciales de México 2026?',
     'Se resuelve según el candidato ganador oficial de las elecciones presidenciales de México 2026.',
     politics_id, admin_id, 'INE - Resultados Oficiales', '2026-12-31', 'active', 0.50, 0.50, 567000, 234000, 'multi_outcome'),
    
    ('¿Qué equipo ganará la Copa Libertadores 2026?',
     'Se resuelve según el equipo campeón oficial de la Copa Libertadores 2026 según la CONMEBOL.',
     sports_id, admin_id, 'CONMEBOL Oficial', '2026-11-30', 'active', 0.50, 0.50, 789000, 345000, 'multi_outcome'),

    -- MERCADOS FLASH (más ejemplos)
    ('¿Bitcoin subirá 5% en la próxima hora?',
     'Se resuelve SÍ si el precio de BTC sube al menos 5% desde el precio actual en la próxima hora.',
     crypto_id, admin_id, 'Coinbase - Precio en Tiempo Real', NOW() + INTERVAL '1 hour', 'active', 0.38, 0.62, 15600, 7800, 'flash'),
    
    ('¿Habrá noticia importante de Apple en las próximas 2 horas?',
     'Se resuelve SÍ si Apple publica un anuncio importante en su sitio web o redes sociales oficiales en las próximas 2 horas.',
     tech_id, admin_id, 'Apple - Comunicados Oficiales', NOW() + INTERVAL '2 hours', 'active', 0.25, 0.75, 11200, 5600, 'flash');

  -- Crear opciones para mercados tipo Escalera adicionales
  
  -- Para Ethereum precio de cierre
  INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
  SELECT id, '< $4,000', NULL, 4000, 0.15, 0 FROM markets WHERE title LIKE '%precio cerrará Ethereum%' LIMIT 1
  UNION ALL
  SELECT id, '$4,000 - $5,000', 4000, 5000, 0.25, 1 FROM markets WHERE title LIKE '%precio cerrará Ethereum%' LIMIT 1
  UNION ALL
  SELECT id, '$5,000 - $6,000', 5000, 6000, 0.30, 2 FROM markets WHERE title LIKE '%precio cerrará Ethereum%' LIMIT 1
  UNION ALL
  SELECT id, '$6,000 - $7,000', 6000, 7000, 0.20, 3 FROM markets WHERE title LIKE '%precio cerrará Ethereum%' LIMIT 1
  UNION ALL
  SELECT id, '> $7,000', 7000, NULL, 0.10, 4 FROM markets WHERE title LIKE '%precio cerrará Ethereum%' LIMIT 1;

  -- Para puntos de LeBron
  INSERT INTO ladder_options (market_id, label, min_value, max_value, current_price, sort_order)
  SELECT id, '< 1,500 puntos', NULL, 1500, 0.10, 0 FROM markets WHERE title LIKE '%puntos anotará LeBron%' LIMIT 1
  UNION ALL
  SELECT id, '1,500 - 1,800 puntos', 1500, 1800, 0.25, 1 FROM markets WHERE title LIKE '%puntos anotará LeBron%' LIMIT 1
  UNION ALL
  SELECT id, '1,800 - 2,000 puntos', 1800, 2000, 0.30, 2 FROM markets WHERE title LIKE '%puntos anotará LeBron%' LIMIT 1
  UNION ALL
  SELECT id, '2,000 - 2,200 puntos', 2000, 2200, 0.25, 3 FROM markets WHERE title LIKE '%puntos anotará LeBron%' LIMIT 1
  UNION ALL
  SELECT id, '> 2,200 puntos', 2200, NULL, 0.10, 4 FROM markets WHERE title LIKE '%puntos anotará LeBron%' LIMIT 1;

  -- Crear opciones para mercados Multi-Outcome
  
  -- Para elecciones de México
  INSERT INTO market_outcomes (market_id, label, description, current_price, sort_order)
  SELECT id, 'Candidato A - Partido X', 'Partido político X', 0.30, 0 FROM markets WHERE title LIKE '%elecciones presidenciales de México%' LIMIT 1
  UNION ALL
  SELECT id, 'Candidato B - Partido Y', 'Partido político Y', 0.35, 1 FROM markets WHERE title LIKE '%elecciones presidenciales de México%' LIMIT 1
  UNION ALL
  SELECT id, 'Candidato C - Partido Z', 'Partido político Z', 0.25, 2 FROM markets WHERE title LIKE '%elecciones presidenciales de México%' LIMIT 1
  UNION ALL
  SELECT id, 'Candidato Independiente', 'Candidato sin partido', 0.10, 3 FROM markets WHERE title LIKE '%elecciones presidenciales de México%' LIMIT 1;

  -- Para Copa Libertadores
  INSERT INTO market_outcomes (market_id, label, description, current_price, sort_order)
  SELECT id, 'Flamengo', 'Flamengo de Brasil', 0.20, 0 FROM markets WHERE title LIKE '%Copa Libertadores 2026%' LIMIT 1
  UNION ALL
  SELECT id, 'Palmeiras', 'Palmeiras de Brasil', 0.18, 1 FROM markets WHERE title LIKE '%Copa Libertadores 2026%' LIMIT 1
  UNION ALL
  SELECT id, 'River Plate', 'River Plate de Argentina', 0.15, 2 FROM markets WHERE title LIKE '%Copa Libertadores 2026%' LIMIT 1
  UNION ALL
  SELECT id, 'Boca Juniors', 'Boca Juniors de Argentina', 0.12, 3 FROM markets WHERE title LIKE '%Copa Libertadores 2026%' LIMIT 1
  UNION ALL
  SELECT id, 'Otro equipo', 'Cualquier otro equipo', 0.35, 4 FROM markets WHERE title LIKE '%Copa Libertadores 2026%' LIMIT 1;

  -- Actualizar campos flash para mercados flash nuevos
  UPDATE markets 
  SET is_flash = TRUE, flash_duration_minutes = 60, flash_end_time = resolution_date
  WHERE title LIKE '%próxima hora%';
  
  UPDATE markets 
  SET is_flash = TRUE, flash_duration_minutes = 120, flash_end_time = resolution_date
  WHERE title LIKE '%próximas 2 horas%';

END $$;
