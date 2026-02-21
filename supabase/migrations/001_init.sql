-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- CITIES & HOUSING DATA
-- ============================================================

CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  state TEXT NOT NULL,
  state_full TEXT,
  metro_area TEXT,
  latitude DECIMAL(9,6),
  longitude DECIMAL(9,6),
  population INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE housing_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  source TEXT NOT NULL, -- 'zillow_zhvi', 'zillow_zori', 'redfin'
  metric TEXT NOT NULL, -- 'median_home_price', 'median_rent', 'inventory', etc.
  value DECIMAL(12,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(city_id, date, source, metric)
);

CREATE TABLE mortgage_rates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  rate_30yr DECIMAL(5,4),
  rate_15yr DECIMAL(5,4),
  source TEXT DEFAULT 'freddie_mac',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(date, source)
);

CREATE TABLE economic_indicators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  indicator TEXT NOT NULL, -- 'inflation_rate', 'unemployment', 'fed_funds_rate'
  value DECIMAL(10,4),
  source TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(date, indicator)
);

CREATE TABLE city_cost_of_living (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  cost_of_living_index DECIMAL(6,2),
  property_tax_rate DECIMAL(6,4),
  state_income_tax_rate DECIMAL(6,4),
  insurance_rate DECIMAL(6,4),
  home_appreciation_rate DECIMAL(6,4),
  rent_inflation_rate DECIMAL(6,4),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(city_id, year)
);

-- ============================================================
-- USER DATA
-- ============================================================

CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  tier TEXT DEFAULT 'free' CHECK (tier IN ('free', 'plus', 'pro', 'lifetime')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE financial_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT DEFAULT 'Default',
  data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  profile_id UUID REFERENCES financial_profiles(id) ON DELETE SET NULL,
  city_ids TEXT[] NOT NULL,
  results JSONB NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  share_slug TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PAYMENTS
-- ============================================================

CREATE TABLE customers (
  id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT UNIQUE
);

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  active BOOLEAN,
  name TEXT,
  description TEXT,
  metadata JSONB
);

CREATE TABLE prices (
  id TEXT PRIMARY KEY,
  product_id TEXT REFERENCES products(id),
  active BOOLEAN,
  type TEXT,
  unit_amount INTEGER,
  currency TEXT,
  interval TEXT,
  interval_count INTEGER,
  metadata JSONB
);

CREATE TABLE subscriptions (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status TEXT,
  price_id TEXT REFERENCES prices(id),
  quantity INTEGER,
  cancel_at_period_end BOOLEAN,
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  ended_at TIMESTAMPTZ
);

CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_type TEXT NOT NULL, -- 'pdf_report', 'extra_cities', 'gift', 'scenarios'
  stripe_payment_intent_id TEXT,
  amount INTEGER,
  status TEXT DEFAULT 'pending',
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- MARKETING & ANALYTICS
-- ============================================================

CREATE TABLE email_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  city_interests TEXT[],
  source TEXT,
  subscribed_at TIMESTAMPTZ DEFAULT NOW(),
  unsubscribed_at TIMESTAMPTZ
);

CREATE TABLE affiliate_clicks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  affiliate_name TEXT NOT NULL,
  affiliate_url TEXT NOT NULL,
  context TEXT, -- 'readiness_hysa', 'readiness_mortgage', 'invest_brokerage'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE data_ingestion_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  source TEXT NOT NULL,
  status TEXT NOT NULL,
  records_processed INTEGER DEFAULT 0,
  error_message TEXT,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_housing_data_city_date ON housing_data(city_id, date DESC);
CREATE INDEX idx_housing_data_source ON housing_data(source);
CREATE INDEX idx_mortgage_rates_date ON mortgage_rates(date DESC);
CREATE INDEX idx_analyses_user ON analyses(user_id);
CREATE INDEX idx_analyses_share ON analyses(share_slug);
CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_financial_profiles_user ON financial_profiles(user_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

-- Users can read/update own profile
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Financial profiles: own only
CREATE POLICY "Users can CRUD own profiles" ON financial_profiles FOR ALL USING (auth.uid() = user_id);

-- Analyses: own or public
CREATE POLICY "Users can view own analyses" ON analyses FOR SELECT USING (auth.uid() = user_id OR is_public = TRUE);
CREATE POLICY "Users can create analyses" ON analyses FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own analyses" ON analyses FOR UPDATE USING (auth.uid() = user_id);

-- Subscriptions: own only
CREATE POLICY "Users can view own subscriptions" ON subscriptions FOR SELECT USING (auth.uid() = user_id);

-- Purchases: own only
CREATE POLICY "Users can view own purchases" ON purchases FOR SELECT USING (auth.uid() = user_id);

-- Public tables (no RLS needed for read)
-- cities, housing_data, mortgage_rates, economic_indicators, city_cost_of_living are public read

-- ============================================================
-- AUTH TRIGGER: Auto-create user row on sign-up
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
