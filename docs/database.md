# Database Structure

PostgreSQL schema for Takia MVP.

## Core Principles

- **Privacy by default** - No recipient names in public tables
- **Dignity first** - No ranking or scoring fields
- **Audit trails** - Track who changed what, when
- **Soft deletes** - Keep history for accountability

---

## Users & Authentication

### users
Core user accounts for all roles.

```sql
id              UUID PRIMARY KEY
email           VARCHAR(255) UNIQUE
hashed_password VARCHAR(255)
role            ENUM('coordinator', 'kitchen_lead', 'volunteer', 'donor')
is_active       BOOLEAN DEFAULT true
created_at      TIMESTAMP
last_active     TIMESTAMP
```

### contact_info
Contact details separated for privacy.

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users(id)
phone           VARCHAR(50)
email           VARCHAR(255)
preferred_method ENUM('phone', 'email', 'sms')
```

---

## Kitchens

### kitchens
Public kitchen information (anonymous).

```sql
id                  UUID PRIMARY KEY
neutral_name        VARCHAR(255)  -- "Kitchen A", not real name
approximate_location VARCHAR(255)  -- "North District", not address
status              ENUM('active', 'offline', 'emergency_shutdown')
current_capacity    INTEGER
max_capacity        INTEGER
created_at          TIMESTAMP
updated_at          TIMESTAMP
```

### verified_kitchen_details
Internal-only verified information.

```sql
id                  UUID PRIMARY KEY
kitchen_id          UUID REFERENCES kitchens(id)
actual_address      TEXT
coordinator_id      UUID REFERENCES users(id)
verification_status ENUM('pending', 'verified', 'suspended')
emergency_contacts  JSONB
verified_at         TIMESTAMP
verified_by         UUID REFERENCES users(id)
```

### kitchen_inventory
Current ingredients available.

```sql
id              UUID PRIMARY KEY
kitchen_id      UUID REFERENCES kitchens(id)
ingredient_name VARCHAR(255)
quantity        DECIMAL
unit            VARCHAR(50)
expiry_date     DATE
cultural_context VARCHAR(100)  -- 'halal', 'kosher', 'vegan'
logged_at       TIMESTAMP
```

---

## Food Rescue

### donations
Surplus food from donors.

```sql
id              UUID PRIMARY KEY
donor_id        UUID REFERENCES users(id)
food_type       ENUM('prepared_meal', 'ingredients', 'packaged')
pickup_start    TIMESTAMP
pickup_end      TIMESTAMP
expiry_urgency  ENUM('immediate', 'today', 'this_week')
status          ENUM('available', 'claimed', 'picked_up', 'distributed')
assigned_volunteer_id UUID REFERENCES users(id)
created_at      TIMESTAMP
```

### food_items
Items within a donation.

```sql
id              UUID PRIMARY KEY
donation_id     UUID REFERENCES donations(id)
name            VARCHAR(255)
quantity        DECIMAL
unit            VARCHAR(50)
estimated_expiry DATE
storage_requirements TEXT
```

---

## Distribution

### pickup_hubs
Safe locations for meal collection.

```sql
id                  UUID PRIMARY KEY
discrete_name       VARCHAR(255)
approximate_location VARCHAR(255)
capacity            INTEGER
status              ENUM('active', 'paused', 'closed')
created_at          TIMESTAMP
```

### appointment_windows
Time slots for pickup hubs.

```sql
id          UUID PRIMARY KEY
hub_id      UUID REFERENCES pickup_hubs(id)
start_time  TIMESTAMP
end_time    TIMESTAMP
capacity    INTEGER
```

### distribution_tokens
Anonymous meal pickup codes.

```sql
token           VARCHAR(64) PRIMARY KEY  -- Cryptographically random
meal_allocation_id UUID REFERENCES meal_allocations(id)
pickup_hub_id   UUID REFERENCES pickup_hubs(id)
appointment_start TIMESTAMP
appointment_end TIMESTAMP
status          ENUM('active', 'used', 'expired')
allows_proxy    BOOLEAN DEFAULT true
created_at      TIMESTAMP
used_at         TIMESTAMP
```

### meal_allocations
Meal assignments (no recipient names).

```sql
id              UUID PRIMARY KEY
kitchen_id      UUID REFERENCES kitchens(id)
meal_count      INTEGER
dietary_notes   TEXT  -- Optional, never required
created_at      TIMESTAMP
```

---

## Delivery Exceptions

### delivery_requests
Dignity-based delivery requests.

```sql
id              UUID PRIMARY KEY
anonymous_id    VARCHAR(64)  -- Not a real name
reason          TEXT  -- Stated reason, never verified
urgency         ENUM('standard', 'urgent')
status          ENUM('pending', 'approved', 'declined', 'completed')
approved_by     UUID REFERENCES users(id)
assigned_volunteer_id UUID REFERENCES users(id)
discrete_location TEXT  -- Vague enough for safety
created_at      TIMESTAMP
```

**Note:** No ranking, scoring, or worthiness fields. Ever.

### delivery_tasks
Assigned delivery work.

```sql
id              UUID PRIMARY KEY
delivery_request_id UUID REFERENCES delivery_requests(id)
volunteer_id    UUID REFERENCES users(id)
meal_allocation_id UUID REFERENCES meal_allocations(id)
delivery_start  TIMESTAMP
delivery_end    TIMESTAMP
status          ENUM('assigned', 'in_progress', 'completed', 'cancelled')
completed_at    TIMESTAMP
```

---

## Volunteers

### volunteers
Volunteer profiles.

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users(id)
availability    ENUM('active', 'paused', 'inactive')
skills          TEXT[]  -- ['driver', 'kitchen_help']
safety_notes    TEXT
created_at      TIMESTAMP
```

### volunteer_tasks
All volunteer work.

```sql
id              UUID PRIMARY KEY
type            ENUM('food_pickup', 'delivery', 'kitchen_support')
volunteer_id    UUID REFERENCES users(id)
status          ENUM('available', 'claimed', 'in_progress', 'completed', 'cancelled')
description     TEXT
location        TEXT
time_start      TIMESTAMP
time_end        TIMESTAMP
claimed_at      TIMESTAMP
completed_at    TIMESTAMP
```

---

## Chuma AI

### chuma_predictions
Shortage forecasts.

```sql
id              UUID PRIMARY KEY
pilot_zone_id   UUID REFERENCES pilot_zones(id)
forecast_date   DATE
predicted_meals INTEGER
confidence_lower INTEGER
confidence_upper INTEGER
confidence_level DECIMAL
explanation     TEXT
generated_at    TIMESTAMP
overridden      BOOLEAN DEFAULT false
override_reason TEXT
```

### chuma_routing
Donation routing suggestions.

```sql
id              UUID PRIMARY KEY
donation_id     UUID REFERENCES donations(id)
recommended_kitchen_id UUID REFERENCES kitchens(id)
reasoning       TEXT
proximity_score DECIMAL
urgency_score   DECIMAL
capacity_score  DECIMAL
generated_at    TIMESTAMP
accepted        BOOLEAN
```

### chuma_nutrition
Meal suggestions.

```sql
id              UUID PRIMARY KEY
kitchen_id      UUID REFERENCES kitchens(id)
meal_name       VARCHAR(255)
ingredients_needed JSONB
estimated_servings INTEGER
nutritional_highlights TEXT[]
explanation     TEXT
generated_at    TIMESTAMP
accepted        BOOLEAN
```

---

## Pilot Zones

### pilot_zones
Geographic pilot areas.

```sql
id              UUID PRIMARY KEY
name            VARCHAR(255)
boundaries      GEOGRAPHY(POLYGON)
safe_zones      GEOGRAPHY(MULTIPOLYGON)
risk_zones      GEOGRAPHY(MULTIPOLYGON)
curfew_start    TIME
curfew_end      TIME
status          ENUM('active', 'paused', 'emergency')
coordinator_id  UUID REFERENCES users(id)
created_at      TIMESTAMP
```

---

## Metrics

### dignity_metrics
Dignity-centered measurements.

```sql
id              UUID PRIMARY KEY
zone_id         UUID REFERENCES pilot_zones(id)
period_start    DATE
period_end      DATE
opt_out_count   INTEGER
incident_reports INTEGER
recipient_feedback JSONB
```

### reliability_metrics
System reliability tracking.

```sql
id              UUID PRIMARY KEY
zone_id         UUID REFERENCES pilot_zones(id)
period_start    DATE
period_end      DATE
kitchen_uptime_percent DECIMAL
avg_recovery_time_minutes INTEGER
outage_count    INTEGER
```

### nourishment_metrics
Food distribution tracking.

```sql
id              UUID PRIMARY KEY
zone_id         UUID REFERENCES pilot_zones(id)
period_start    DATE
period_end      DATE
meals_distributed INTEGER
missed_meal_days_reduced INTEGER
cultural_respect_score DECIMAL
```

### chuma_accountability
AI accountability tracking.

```sql
id              UUID PRIMARY KEY
period_start    DATE
period_end      DATE
override_rate   DECIMAL
explanation_clarity_score DECIMAL
bias_check_results JSONB
harm_prevention_incidents INTEGER
```

---

## Indexes

Key indexes for performance:

```sql
-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Kitchens
CREATE INDEX idx_kitchens_status ON kitchens(status);
CREATE INDEX idx_verified_kitchen_details_coordinator ON verified_kitchen_details(coordinator_id);

-- Donations
CREATE INDEX idx_donations_status ON donations(status);
CREATE INDEX idx_donations_donor ON donations(donor_id);
CREATE INDEX idx_donations_volunteer ON donations(assigned_volunteer_id);

-- Tokens
CREATE INDEX idx_distribution_tokens_status ON distribution_tokens(status);
CREATE INDEX idx_distribution_tokens_hub ON distribution_tokens(pickup_hub_id);

-- Tasks
CREATE INDEX idx_volunteer_tasks_status ON volunteer_tasks(status);
CREATE INDEX idx_volunteer_tasks_volunteer ON volunteer_tasks(volunteer_id);
```

---

## Privacy Rules

**Never store in database:**
- Recipient real names
- Recipient addresses (only discrete/approximate)
- Photos without explicit consent
- Justifications for need

**Always encrypt:**
- Actual kitchen addresses
- Emergency contacts
- Sensitive personal data

**Audit everything:**
- Who accessed verified kitchen details
- Who approved delivery requests
- Who overrode Chuma suggestions

---

**Remember:** If a field could be used to shame, rank, or expose someone, it doesn't belong in this database.
