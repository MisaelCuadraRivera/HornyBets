-- HornyBets Advanced Markets Schema
-- Nuevos tipos de mercados y sistema social

-- ==========================================
-- NUEVOS TIPOS DE MERCADOS
-- ==========================================

-- Tipo de mercado extendido
ALTER TABLE markets ADD COLUMN IF NOT EXISTS market_type VARCHAR(30) DEFAULT 'binary' 
  CHECK (market_type IN ('binary', 'ladder', 'closest_wins', 'league', 'deck', 'live', 'flash', 'creator'));

-- Escaleras de Probabilidad (Ladder Markets)
CREATE TABLE IF NOT EXISTS ladder_options (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  label VARCHAR(100) NOT NULL, -- e.g. "< $45k", "$45k-$48k"
  min_value DECIMAL(20, 6),
  max_value DECIMAL(20, 6),
  current_price DECIMAL(10, 6) DEFAULT 0.1,
  total_shares DECIMAL(20, 6) DEFAULT 0,
  is_winner BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Closest Wins Markets
CREATE TABLE IF NOT EXISTS closest_wins_tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  predicted_value DECIMAL(20, 6) NOT NULL,
  ticket_price DECIMAL(20, 6) NOT NULL,
  is_winner BOOLEAN DEFAULT FALSE,
  distance_from_result DECIMAL(20, 6),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ligas de Predicción (Seasons)
CREATE TABLE IF NOT EXISTS leagues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  prize_pool DECIMAL(20, 6) DEFAULT 0,
  entry_fee DECIMAL(20, 6) DEFAULT 0,
  max_participants INTEGER DEFAULT 1000,
  status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'finished')),
  banner_image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS league_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  league_id UUID REFERENCES leagues(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  total_points DECIMAL(20, 6) DEFAULT 0,
  correct_predictions INTEGER DEFAULT 0,
  total_predictions INTEGER DEFAULT 0,
  rank INTEGER,
  prize_won DECIMAL(20, 6) DEFAULT 0,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(league_id, user_id)
);

CREATE TABLE IF NOT EXISTS league_markets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  league_id UUID REFERENCES leagues(id) ON DELETE CASCADE,
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  points_multiplier DECIMAL(5, 2) DEFAULT 1.0,
  UNIQUE(league_id, market_id)
);

-- Sistema de Cartas (Deck Markets)
CREATE TABLE IF NOT EXISTS deck_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  rarity VARCHAR(20) DEFAULT 'common' CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  card_image TEXT,
  boost_multiplier DECIMAL(5, 2) DEFAULT 1.0,
  max_supply INTEGER DEFAULT 1000,
  current_supply INTEGER DEFAULT 0,
  floor_price DECIMAL(20, 6) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  card_id UUID REFERENCES deck_cards(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  quantity INTEGER DEFAULT 1,
  purchase_price DECIMAL(20, 6),
  acquired_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Flash Markets (Micro-eventos)
ALTER TABLE markets ADD COLUMN IF NOT EXISTS is_flash BOOLEAN DEFAULT FALSE;
ALTER TABLE markets ADD COLUMN IF NOT EXISTS flash_duration_minutes INTEGER;
ALTER TABLE markets ADD COLUMN IF NOT EXISTS flash_end_time TIMESTAMP WITH TIME ZONE;

-- Live Markets (Tiempo real)
ALTER TABLE markets ADD COLUMN IF NOT EXISTS is_live BOOLEAN DEFAULT FALSE;
ALTER TABLE markets ADD COLUMN IF NOT EXISTS live_event_id VARCHAR(100);
ALTER TABLE markets ADD COLUMN IF NOT EXISTS last_price_update TIMESTAMP WITH TIME ZONE;

-- ==========================================
-- SISTEMA SOCIAL (TIPO X PARA APOSTADORES)
-- ==========================================

-- Perfiles extendidos de usuarios
ALTER TABLE users ADD COLUMN IF NOT EXISTS display_name VARCHAR(100);
ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS banner_url TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_creator BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS total_profit DECIMAL(20, 6) DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS win_rate DECIMAL(5, 2) DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS total_trades INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS reputation_score INTEGER DEFAULT 0;

-- Seguidores
CREATE TABLE IF NOT EXISTS followers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

-- Posts (tipo tweets de apostadores)
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  market_id UUID REFERENCES markets(id) ON DELETE SET NULL, -- Post puede estar vinculado a un mercado
  position_side VARCHAR(4) CHECK (position_side IN ('YES', 'NO')), -- Mostrar posición del usuario
  image_url TEXT,
  likes_count INTEGER DEFAULT 0,
  reposts_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Likes en posts
CREATE TABLE IF NOT EXISTS post_likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);

-- Reposts
CREATE TABLE IF NOT EXISTS reposts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);

-- Comentarios en posts
CREATE TABLE IF NOT EXISTS post_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Creator Markets Hub
CREATE TABLE IF NOT EXISTS creator_hubs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  hub_name VARCHAR(100) NOT NULL,
  description TEXT,
  total_volume DECIMAL(20, 6) DEFAULT 0,
  total_markets INTEGER DEFAULT 0,
  accuracy_rate DECIMAL(5, 2) DEFAULT 0,
  followers_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trader vs Crowd (Batallas de predicción)
CREATE TABLE IF NOT EXISTS prediction_battles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) ON DELETE CASCADE,
  challenger_id UUID REFERENCES users(id), -- El "experto" que hace la predicción
  challenger_prediction DECIMAL(10, 6) NOT NULL, -- e.g., 0.70 = 70%
  crowd_prediction DECIMAL(10, 6), -- Promedio del mercado
  challenger_won BOOLEAN,
  stake_amount DECIMAL(20, 6) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notificaciones
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL, -- 'follow', 'like', 'comment', 'market_resolved', 'league_update', etc.
  actor_id UUID REFERENCES users(id),
  reference_id UUID, -- ID del post, market, etc.
  reference_type VARCHAR(50), -- 'post', 'market', 'league', etc.
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_ladder_options_market ON ladder_options(market_id);
CREATE INDEX IF NOT EXISTS idx_closest_wins_market ON closest_wins_tickets(market_id);
CREATE INDEX IF NOT EXISTS idx_league_participants_league ON league_participants(league_id);
CREATE INDEX IF NOT EXISTS idx_league_participants_user ON league_participants(user_id);
CREATE INDEX IF NOT EXISTS idx_followers_follower ON followers(follower_id);
CREATE INDEX IF NOT EXISTS idx_followers_following ON followers(following_id);
CREATE INDEX IF NOT EXISTS idx_posts_user ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_market ON posts(market_id);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_deck_cards_market ON deck_cards(market_id);
CREATE INDEX IF NOT EXISTS idx_user_cards_user ON user_cards(user_id);

-- Categorías adicionales para nuevos tipos
INSERT INTO categories (name, slug, description) VALUES
  ('Ligas', 'ligas', 'Competencias y temporadas de predicción'),
  ('Flash', 'flash', 'Mercados rápidos de 5 a 60 minutos'),
  ('Live', 'live', 'Mercados en tiempo real'),
  ('Cartas', 'cartas', 'Mercados coleccionables tipo cartas')
ON CONFLICT (slug) DO NOTHING;
