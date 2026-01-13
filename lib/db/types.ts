export interface User {
  id: string
  wallet_address: string
  username: string | null
  full_name: string | null
  email: string | null
  phone: string | null
  display_name: string | null
  bio: string | null
  avatar_url: string | null
  banner_url: string | null
  is_verified: boolean
  is_creator: boolean
  total_profit: number
  win_rate: number
  total_trades: number
  reputation_score: number
  created_at: Date
  updated_at: Date
}

export interface UserProfile extends User {
  followers_count: number
  following_count: number
  is_following?: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: Date
}

export type MarketStatus = "pending" | "active" | "resolved" | "disputed" | "cancelled"
export type MarketType = "binary" | "ladder" | "closest_wins" | "league" | "deck" | "live" | "flash" | "creator" | "parley" | "conditional" | "time_based" | "multi_outcome"

export interface Market {
  id: string
  contract_address: string | null
  title: string
  description: string | null
  category_id: string | null
  creator_id: string | null
  resolution_source: string
  resolution_date: Date
  status: MarketStatus
  outcome: boolean | null
  resolved_at: Date | null
  dispute_deadline: Date | null
  total_volume: number
  yes_price: number
  no_price: number
  liquidity_usdc: number
  market_type: MarketType
  is_flash: boolean
  flash_duration_minutes: number | null
  flash_end_time: Date | null
  is_live: boolean
  live_event_id: string | null
  last_price_update: Date | null
  created_at: Date
  updated_at: Date
}

export interface MarketWithCategory extends Market {
  category_name: string | null
  category_slug: string | null
  creator_address: string | null
  creator_username: string | null
  creator_avatar: string | null
}

export interface LadderOption {
  id: string
  market_id: string
  label: string
  min_value: number | null
  max_value: number | null
  current_price: number
  total_shares: number
  is_winner: boolean
  sort_order: number
  created_at: Date
}

export interface ClosestWinsTicket {
  id: string
  market_id: string
  user_id: string
  predicted_value: number
  ticket_price: number
  is_winner: boolean
  distance_from_result: number | null
  created_at: Date
}

export interface League {
  id: string
  name: string
  description: string | null
  start_date: Date
  end_date: Date
  prize_pool: number
  entry_fee: number
  max_participants: number
  status: "upcoming" | "active" | "finished"
  banner_image: string | null
  participants_count?: number
  created_at: Date
}

export interface LeagueParticipant {
  id: string
  league_id: string
  user_id: string
  total_points: number
  correct_predictions: number
  total_predictions: number
  rank: number | null
  prize_won: number
  joined_at: Date
  // Extended
  user?: UserProfile
}

export type CardRarity = "common" | "rare" | "epic" | "legendary"

export interface DeckCard {
  id: string
  market_id: string
  rarity: CardRarity
  card_image: string | null
  boost_multiplier: number
  max_supply: number
  current_supply: number
  floor_price: number
  market?: Market
  created_at: Date
}

export interface UserCard {
  id: string
  card_id: string
  user_id: string
  quantity: number
  purchase_price: number
  acquired_at: Date
  card?: DeckCard
}

export interface Post {
  id: string
  user_id: string
  content: string
  market_id: string | null
  position_side: "YES" | "NO" | null
  image_url: string | null
  likes_count: number
  reposts_count: number
  comments_count: number
  is_pinned: boolean
  created_at: Date
  // Extended
  user?: UserProfile
  market?: Market
  is_liked?: boolean
  is_reposted?: boolean
}

export interface PostComment {
  id: string
  post_id: string
  user_id: string
  content: string
  likes_count: number
  created_at: Date
  user?: UserProfile
}

export interface CreatorHub {
  id: string
  user_id: string
  hub_name: string
  description: string | null
  total_volume: number
  total_markets: number
  accuracy_rate: number
  followers_count: number
  created_at: Date
  user?: UserProfile
  markets?: Market[]
}

export interface PredictionBattle {
  id: string
  market_id: string
  challenger_id: string
  challenger_prediction: number
  crowd_prediction: number | null
  challenger_won: boolean | null
  stake_amount: number
  created_at: Date
  challenger?: UserProfile
  market?: Market
}

export type NotificationType =
  | "follow"
  | "like"
  | "comment"
  | "repost"
  | "market_resolved"
  | "league_update"
  | "battle_challenge"
  | "card_drop"

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  actor_id: string | null
  reference_id: string | null
  reference_type: string | null
  message: string | null
  is_read: boolean
  created_at: Date
  actor?: UserProfile
}

export type OrderSide = "YES" | "NO"
export type OrderType = "limit" | "market"
export type OrderDirection = "buy" | "sell"
export type OrderStatus = "open" | "partial" | "filled" | "cancelled"

export interface Order {
  id: string
  market_id: string
  user_id: string
  side: OrderSide
  order_type: OrderType
  direction: OrderDirection
  price: number
  quantity: number
  filled_quantity: number
  status: OrderStatus
  tx_hash: string | null
  created_at: Date
  updated_at: Date
}

export interface Trade {
  id: string
  market_id: string
  buyer_id: string
  seller_id: string
  maker_order_id: string | null
  taker_order_id: string | null
  side: OrderSide
  price: number
  quantity: number
  total_usdc: number
  fee_usdc: number
  tx_hash: string | null
  created_at: Date
}

export interface Position {
  id: string
  user_id: string
  market_id: string
  yes_shares: number
  no_shares: number
  yes_cost_basis: number
  no_cost_basis: number
  realized_pnl: number
  updated_at: Date
}

export interface PositionWithMarket extends Position {
  market_title: string
  market_status: MarketStatus
  yes_price: number
  no_price: number
  market_outcome: boolean | null
}

export interface Comment {
  id: string
  market_id: string
  user_id: string
  content: string
  created_at: Date
}

export interface CommentWithUser extends Comment {
  wallet_address: string
  username: string | null
}

// API Request/Response types
export interface CreateMarketRequest {
  title: string
  description?: string
  category_slug: string
  resolution_source: string
  resolution_date: string
  creator_address: string
  market_type?: MarketType
  ladder_options?: { label: string; min_value?: number; max_value?: number }[]
  is_flash?: boolean
  flash_duration_minutes?: number
}

export interface PlaceOrderRequest {
  market_id: string
  wallet_address: string
  side: OrderSide
  order_type: OrderType
  direction: OrderDirection
  price: number
  quantity: number
}

export interface OrderBookEntry {
  price: number
  quantity: number
  order_count: number
}

export interface OrderBook {
  yes_bids: OrderBookEntry[]
  yes_asks: OrderBookEntry[]
  no_bids: OrderBookEntry[]
  no_asks: OrderBookEntry[]
}

export interface CreatePostRequest {
  wallet_address: string
  content: string
  market_id?: string
  position_side?: "YES" | "NO"
  image_url?: string
}

export interface FollowRequest {
  follower_address: string
  following_id: string
}
