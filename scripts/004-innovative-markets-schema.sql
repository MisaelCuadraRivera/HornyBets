-- HornyBets Innovative Markets Schema
-- Nuevos tipos de apuestas innovadores

-- ==========================================
-- NUEVOS TIPOS DE MERCADOS INNOVADORES
-- ==========================================

-- Extender tipos de mercado
ALTER TABLE markets DROP CONSTRAINT IF EXISTS markets_market_type_check;
ALTER TABLE markets ADD CONSTRAINT markets_market_type_check 
  CHECK (market_type IN ('binary', 'ladder', 'closest_wins', 'league', 'deck', 'live', 'flash', 'creator', 'parley', 'conditional', 'time_based', 'multi_outcome'));

-- Parley/Combo Markets (Múltiples predicciones combinadas)
CREATE TABLE IF NOT EXISTS parley_markets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  component_market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  required_outcome BOOLEAN NOT NULL, -- true = YES, false = NO
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(parent_market_id, component_market_id)
);

-- Conditional Markets (Si X entonces Y)
CREATE TABLE IF NOT EXISTS conditional_markets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  condition_market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  condition_outcome BOOLEAN NOT NULL, -- Si este mercado resuelve así...
  then_market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  then_outcome BOOLEAN NOT NULL, -- ...entonces este mercado resuelve así
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Time-Based Markets (Precio en tiempo específico)
CREATE TABLE IF NOT EXISTS time_based_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  snapshot_time TIMESTAMP WITH TIME ZONE NOT NULL,
  yes_price DECIMAL(10, 6) NOT NULL,
  no_price DECIMAL(10, 6) NOT NULL,
  volume_at_snapshot DECIMAL(20, 6) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Multi-Outcome Markets (Más de 2 opciones)
CREATE TABLE IF NOT EXISTS market_outcomes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  label VARCHAR(100) NOT NULL,
  description TEXT,
  current_price DECIMAL(10, 6) DEFAULT 0.1,
  total_shares DECIMAL(20, 6) DEFAULT 0,
  is_winner BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rankings y Leaderboards
CREATE TABLE IF NOT EXISTS global_rankings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ranking_type VARCHAR(50) NOT NULL, -- 'profit', 'win_rate', 'volume', 'reputation'
  rank_position INTEGER NOT NULL,
  score DECIMAL(20, 6) NOT NULL,
  period VARCHAR(20) DEFAULT 'all_time', -- 'daily', 'weekly', 'monthly', 'all_time'
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, ranking_type, period)
);

-- Notificaciones mejoradas
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS metadata JSONB;
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS action_url TEXT;

-- Logros y Achievements
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon_url TEXT,
  rarity VARCHAR(20) DEFAULT 'common' CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  requirement_type VARCHAR(50), -- 'profit', 'win_streak', 'trades', etc.
  requirement_value DECIMAL(20, 6),
  reward_multiplier DECIMAL(5, 2) DEFAULT 1.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  progress DECIMAL(20, 6) DEFAULT 0,
  is_unlocked BOOLEAN DEFAULT FALSE,
  UNIQUE(user_id, achievement_id)
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_parley_markets_parent ON parley_markets(parent_market_id);
CREATE INDEX IF NOT EXISTS idx_conditional_markets_parent ON conditional_markets(parent_market_id);
CREATE INDEX IF NOT EXISTS idx_time_snapshots_market ON time_based_snapshots(market_id, snapshot_time);
CREATE INDEX IF NOT EXISTS idx_market_outcomes_market ON market_outcomes(market_id);
CREATE INDEX IF NOT EXISTS idx_global_rankings_type ON global_rankings(ranking_type, period, rank_position);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user ON user_achievements(user_id, is_unlocked);

-- Insertar achievements por defecto
INSERT INTO achievements (code, name, description, rarity, requirement_type, requirement_value) VALUES
  ('first_trade', 'Primer Paso', 'Realiza tu primer trade', 'common', 'trades', 1),
  ('profit_1k', 'Mil dólares', 'Gana $1,000 en profit', 'rare', 'profit', 1000),
  ('profit_10k', 'Diez mil dólares', 'Gana $10,000 en profit', 'epic', 'profit', 10000),
  ('profit_100k', 'Cien mil dólares', 'Gana $100,000 en profit', 'legendary', 'profit', 100000),
  ('win_streak_5', 'Racha de 5', '5 predicciones correctas seguidas', 'rare', 'win_streak', 5),
  ('win_streak_10', 'Racha de 10', '10 predicciones correctas seguidas', 'epic', 'win_streak', 10),
  ('win_streak_20', 'Racha de 20', '20 predicciones correctas seguidas', 'legendary', 'win_streak', 20),
  ('volume_100k', 'Trader Activo', 'Genera $100k en volumen', 'rare', 'volume', 100000),
  ('league_winner', 'Campeón', 'Gana una liga', 'epic', 'league_wins', 1),
  ('creator_10', 'Creador', 'Crea 10 mercados', 'rare', 'markets_created', 10)
ON CONFLICT (code) DO NOTHING;
