-- MenuCost — Restaurant Inventory + Food Cost
-- PostgreSQL Schema — 2026-04-03

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscription_tier VARCHAR(20) DEFAULT 'free' CHECK (subscription_tier IN ('free', 'solo', 'multi')),
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_users_clerk_id ON users(clerk_id);

CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  address TEXT,
  target_food_cost_pct DECIMAL(5,2) DEFAULT 30.00,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_locations_user ON locations(user_id);

CREATE TABLE suppliers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
  supplier_id UUID REFERENCES suppliers(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100), -- 'protein', 'produce', 'dairy', 'dry_goods', 'beverages', 'other'
  unit VARCHAR(50) NOT NULL, -- 'lb', 'oz', 'kg', 'g', 'each', 'gallon', 'liter', 'cup', 'case'
  pack_size DECIMAL(10,4), -- e.g. 10 (lbs per case) — null if sold by unit
  cost_per_pack DECIMAL(10,4), -- cost for one pack/case
  cost_per_unit DECIMAL(10,6), -- computed: cost_per_pack / pack_size
  current_stock DECIMAL(10,4) DEFAULT 0,
  par_level DECIMAL(10,4), -- reorder point
  active BOOLEAN DEFAULT TRUE,
  last_price_update TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_ingredients_user ON ingredients(user_id);
CREATE INDEX idx_ingredients_location ON ingredients(location_id);
CREATE INDEX idx_ingredients_category ON ingredients(category);

CREATE TABLE ingredient_price_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  cost_per_unit DECIMAL(10,6) NOT NULL,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_price_history_ingredient ON ingredient_price_history(ingredient_id);

CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100), -- 'appetizer', 'entree', 'dessert', 'beverage', 'modifier'
  menu_price DECIMAL(10,2),
  serving_size_notes TEXT,
  total_food_cost DECIMAL(10,4), -- computed from ingredients
  food_cost_pct DECIMAL(5,2), -- total_food_cost / menu_price * 100
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_recipes_user ON recipes(user_id);

CREATE TABLE recipe_ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  quantity DECIMAL(10,4) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  unit_cost_at_time DECIMAL(10,6), -- snapshot of ingredient cost when added
  line_cost DECIMAL(10,6), -- quantity * unit_cost
  UNIQUE(recipe_id, ingredient_id)
);
CREATE INDEX idx_recipe_ingredients_recipe ON recipe_ingredients(recipe_id);

CREATE TABLE inventory_counts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
  count_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status VARCHAR(20) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_inventory_counts_location ON inventory_counts(location_id, count_date);

CREATE TABLE inventory_count_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  count_id UUID REFERENCES inventory_counts(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  quantity_counted DECIMAL(10,4),
  quantity_expected DECIMAL(10,4),
  variance DECIMAL(10,4),
  UNIQUE(count_id, ingredient_id)
);

CREATE TABLE waste_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  waste_date DATE NOT NULL DEFAULT CURRENT_DATE,
  quantity DECIMAL(10,4) NOT NULL,
  reason VARCHAR(50) CHECK (reason IN ('spoilage', 'overproduction', 'prep_waste', 'spill', 'other')),
  estimated_cost DECIMAL(10,4),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_waste_log_user ON waste_log(user_id, waste_date);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_subscription_id VARCHAR(255),
  tier VARCHAR(20),
  status VARCHAR(20),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_subscriptions_user_id ON subscriptions(user_id);

-- View: recipe cost summary
CREATE VIEW recipe_cost_summary AS
SELECT 
  r.id, r.user_id, r.name, r.category,
  r.menu_price,
  COALESCE(SUM(ri.line_cost), 0) as total_food_cost,
  CASE WHEN r.menu_price > 0 
    THEN ROUND((COALESCE(SUM(ri.line_cost), 0) / r.menu_price * 100), 2)
    ELSE NULL 
  END as food_cost_pct
FROM recipes r
LEFT JOIN recipe_ingredients ri ON r.id = ri.recipe_id
GROUP BY r.id, r.user_id, r.name, r.category, r.menu_price;
