-- Prediction Market Database Schema
-- Run this script to initialize the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (wallet-based authentication)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  wallet_address VARCHAR(42) UNIQUE NOT NULL,
  username VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories for markets
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Markets table
CREATE TABLE markets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  contract_address VARCHAR(42) UNIQUE,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id),
  creator_id UUID REFERENCES users(id),
  
  -- Market parameters
  resolution_source TEXT NOT NULL,
  resolution_date TIMESTAMP WITH TIME ZONE NOT NULL,
  
  -- Current state
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'resolved', 'disputed', 'cancelled')),
  outcome BOOLEAN, -- NULL = unresolved, true = YES, false = NO
  resolved_at TIMESTAMP WITH TIME ZONE,
  dispute_deadline TIMESTAMP WITH TIME ZONE,
  
  -- Cached liquidity data (updated by indexer)
  total_volume DECIMAL(20, 6) DEFAULT 0,
  yes_price DECIMAL(10, 6) DEFAULT 0.5,
  no_price DECIMAL(10, 6) DEFAULT 0.5,
  liquidity_usdc DECIMAL(20, 6) DEFAULT 0,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table (off-chain order book)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  
  -- Order details
  side VARCHAR(4) NOT NULL CHECK (side IN ('YES', 'NO')),
  order_type VARCHAR(10) NOT NULL CHECK (order_type IN ('limit', 'market')),
  direction VARCHAR(4) NOT NULL CHECK (direction IN ('buy', 'sell')),
  
  -- Amounts
  price DECIMAL(10, 6) NOT NULL CHECK (price > 0 AND price < 1),
  quantity DECIMAL(20, 6) NOT NULL CHECK (quantity > 0),
  filled_quantity DECIMAL(20, 6) DEFAULT 0,
  
  -- Status
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'partial', 'filled', 'cancelled')),
  
  -- Blockchain reference
  tx_hash VARCHAR(66),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trades table (executed trades)
CREATE TABLE trades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) NOT NULL,
  
  -- Parties
  buyer_id UUID REFERENCES users(id) NOT NULL,
  seller_id UUID REFERENCES users(id) NOT NULL,
  maker_order_id UUID REFERENCES orders(id),
  taker_order_id UUID REFERENCES orders(id),
  
  -- Trade details
  side VARCHAR(4) NOT NULL CHECK (side IN ('YES', 'NO')),
  price DECIMAL(10, 6) NOT NULL,
  quantity DECIMAL(20, 6) NOT NULL,
  total_usdc DECIMAL(20, 6) NOT NULL,
  fee_usdc DECIMAL(20, 6) NOT NULL,
  
  -- Blockchain reference
  tx_hash VARCHAR(66),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Positions table (user holdings per market)
CREATE TABLE positions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) NOT NULL,
  market_id UUID REFERENCES markets(id) NOT NULL,
  
  -- Share holdings
  yes_shares DECIMAL(20, 6) DEFAULT 0,
  no_shares DECIMAL(20, 6) DEFAULT 0,
  
  -- Cost basis for P&L calculation
  yes_cost_basis DECIMAL(20, 6) DEFAULT 0,
  no_cost_basis DECIMAL(20, 6) DEFAULT 0,
  
  -- Realized P&L
  realized_pnl DECIMAL(20, 6) DEFAULT 0,
  
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(user_id, market_id)
);

-- Market comments/discussion
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  market_id UUID REFERENCES markets(id) NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_markets_status ON markets(status);
CREATE INDEX idx_markets_category ON markets(category_id);
CREATE INDEX idx_markets_resolution_date ON markets(resolution_date);
CREATE INDEX idx_orders_market_status ON orders(market_id, status);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_trades_market ON trades(market_id);
CREATE INDEX idx_trades_buyer ON trades(buyer_id);
CREATE INDEX idx_trades_seller ON trades(seller_id);
CREATE INDEX idx_positions_user ON positions(user_id);
CREATE INDEX idx_positions_market ON positions(market_id);
CREATE INDEX idx_comments_market ON comments(market_id);

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
  ('Politics', 'politics', 'Elections, policy, and government predictions'),
  ('Sports', 'sports', 'Sports outcomes and championships'),
  ('Crypto', 'crypto', 'Cryptocurrency prices and events'),
  ('Technology', 'technology', 'Tech releases, company events, and innovations'),
  ('Entertainment', 'entertainment', 'Movies, TV, awards, and pop culture'),
  ('Economics', 'economics', 'Economic indicators and financial events'),
  ('Science', 'science', 'Scientific discoveries and space exploration'),
  ('Other', 'other', 'Miscellaneous predictions');
