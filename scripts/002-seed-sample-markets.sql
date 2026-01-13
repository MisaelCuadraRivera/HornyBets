-- Seed sample markets for testing
-- Run this after 001-create-schema.sql

-- Create a test user
INSERT INTO users (wallet_address, username)
VALUES ('0x0000000000000000000000000000000000000001', 'PredictX Admin')
ON CONFLICT (wallet_address) DO NOTHING;

-- Get the admin user ID and category IDs
DO $$
DECLARE
  admin_id UUID;
  politics_id UUID;
  sports_id UUID;
  crypto_id UUID;
  tech_id UUID;
  econ_id UUID;
BEGIN
  SELECT id INTO admin_id FROM users WHERE wallet_address = '0x0000000000000000000000000000000000000001';
  SELECT id INTO politics_id FROM categories WHERE slug = 'politics';
  SELECT id INTO sports_id FROM categories WHERE slug = 'sports';
  SELECT id INTO crypto_id FROM categories WHERE slug = 'crypto';
  SELECT id INTO tech_id FROM categories WHERE slug = 'technology';
  SELECT id INTO econ_id FROM categories WHERE slug = 'economics';

  -- Insert sample markets
  INSERT INTO markets (title, description, category_id, creator_id, resolution_source, resolution_date, status, yes_price, no_price, total_volume, liquidity_usdc)
  VALUES
    -- Politics
    ('Will the US pass major AI regulation by end of 2026?',
     'Resolves YES if the US Congress passes and the President signs legislation specifically regulating artificial intelligence systems by December 31, 2026.',
     politics_id, admin_id, 'Official US Congress Records', '2026-12-31', 'active', 0.42, 0.58, 125000, 45000),
    
    ('Will voter turnout exceed 60% in the 2026 US midterms?',
     'Resolves YES if official voter turnout statistics show more than 60% of eligible voters participated in the November 2026 US midterm elections.',
     politics_id, admin_id, 'US Election Commission', '2026-11-15', 'active', 0.35, 0.65, 89000, 32000),

    -- Sports
    ('Will a team score 200+ points in an NBA game in 2026?',
     'Resolves YES if any NBA team scores 200 or more points in a single regular season or playoff game during the 2025-2026 season.',
     sports_id, admin_id, 'Official NBA Statistics', '2026-06-30', 'active', 0.08, 0.92, 67000, 28000),
    
    ('Will Manchester City win the 2025-26 Premier League?',
     'Resolves YES if Manchester City is declared the winner of the 2025-26 English Premier League season.',
     sports_id, admin_id, 'Premier League Official', '2026-05-25', 'active', 0.55, 0.45, 234000, 89000),

    -- Crypto
    ('Will Bitcoin reach $150,000 before July 2026?',
     'Resolves YES if Bitcoin (BTC) trades at or above $150,000 USD on any major exchange (Coinbase, Binance, Kraken) before July 1, 2026.',
     crypto_id, admin_id, 'CoinGecko Price Data', '2026-07-01', 'active', 0.38, 0.62, 567000, 234000),
    
    ('Will Ethereum flip Bitcoin in market cap in 2026?',
     'Resolves YES if Ethereum market capitalization exceeds Bitcoin market capitalization at any point in 2026.',
     crypto_id, admin_id, 'CoinMarketCap', '2026-12-31', 'active', 0.12, 0.88, 189000, 78000),
    
    ('Will a major stablecoin depeg more than 5% in 2026?',
     'Resolves YES if USDT, USDC, or DAI trades below $0.95 on major exchanges for more than 24 hours in 2026.',
     crypto_id, admin_id, 'Multiple Exchange Data', '2026-12-31', 'active', 0.22, 0.78, 145000, 56000),

    -- Technology
    ('Will Apple release AR glasses in 2026?',
     'Resolves YES if Apple officially releases and ships consumer AR glasses (not Vision Pro successor) by December 31, 2026.',
     tech_id, admin_id, 'Apple Official Announcements', '2026-12-31', 'active', 0.45, 0.55, 178000, 67000),
    
    ('Will OpenAI release GPT-5 before June 2026?',
     'Resolves YES if OpenAI publicly announces and makes available (API or ChatGPT) a model officially named GPT-5 before June 1, 2026.',
     tech_id, admin_id, 'OpenAI Official Blog', '2026-06-01', 'active', 0.72, 0.28, 445000, 189000),

    -- Economics
    ('Will the Fed cut rates below 3% in 2026?',
     'Resolves YES if the Federal Reserve Federal Funds Rate target range falls entirely below 3.00% at any point in 2026.',
     econ_id, admin_id, 'Federal Reserve', '2026-12-31', 'active', 0.48, 0.52, 312000, 134000),
    
    ('Will US inflation (CPI) stay below 3% for all of 2026?',
     'Resolves YES if all monthly CPI year-over-year readings in 2026 are below 3.0%.',
     econ_id, admin_id, 'Bureau of Labor Statistics', '2026-12-31', 'active', 0.58, 0.42, 278000, 112000);

END $$;
