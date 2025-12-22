# Design Document: Takia MVP Platform

## Overview

The Takia MVP Platform is a crisis-ready, dignity-first system for coordinating community kitchens, food rescue, and meal distribution. The platform consists of a Next.js web application serving as the main orchestrator, a FastAPI core backend for business logic and data management, separate FastAPI ML services for Chuma AI capabilities, and PostgreSQL as the source of truth.

The design prioritizes offline tolerance, graceful degradation, and human override of all automated decisions. The system is built for a pilot deployment in a crisis zone with 2 kitchens, 60 households, 12 volunteers, and 2 restaurant partners.

## Architecture

### System Components

```mermaid
graph TB
    subgraph "Client Layer"
        PWA[Progressive Web App - Next.js]
    end
    
    subgraph "Application Layer"
        API[Core API - FastAPI]
        Auth[Authentication Service]
    end
    
    subgraph "ML Layer"
        Chuma[Chuma AI Services - FastAPI]
        Forecast[Shortage Prediction]
        Router[Donation Routing]
        Nutrition[Nutrition Recommendations]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL)]
        Cache[Redis - Future]
    end
    
    PWA --> API
    PWA --> Auth
    API --> Chuma
    Chuma --> Forecast
    Chuma --> Router
    Chuma --> Nutrition
    API --> DB
    Chuma --> DB
    
    style PWA fill:#e1f5ff
    style Chuma fill:#fff4e1
    style DB fill:#f0f0f0
```

### Technology Stack

**Frontend:**
- Next.js 14+ with App Router
- TypeScript for type safety
- shadcn/ui for accessible components
- Framer Motion for calm, respectful animations
- Progressive Web App (PWA) support for offline capability

**Backend:**
- FastAPI for core API and ML services
- PostgreSQL for persistent storage
- Redis (future) for task queues and caching
- Pydantic for data validation

**ML Stack:**
- PyTorch or TensorFlow for time series forecasting
- Pandas for data preparation and analysis
- Scikit-Learn for routing algorithms and baseline models

### Deployment Strategy

**MVP Phase:**
- Centralized deployment for easier monitoring and updates
- Single PostgreSQL instance with regular backups
- ML services as separate FastAPI apps for independent scaling
- Low-bandwidth optimized API responses

**Future Considerations:**
- Modular ML interfaces for potential local deployment
- Offline-first data sync protocols
- Distributed kitchen network support

## Components and Interfaces

### 1. Kitchen Management Module

**Responsibilities:**
- Track kitchen capacity, status, and inventory
- Manage kitchen coordinator access
- Handle public vs. verified visibility layers
- Support emergency shutdown capability

**Key Interfaces:**

```typescript
interface Kitchen {
  id: string;
  neutralName: string;  // Public-facing name
  approximateLocation: string;  // Vague location for safety
  status: 'active' | 'offline' | 'emergency_shutdown';
  currentCapacity: number;
  maxCapacity: number;
  operatingHours: TimeWindow[];
  verifiedDetails: VerifiedKitchenDetails;  // Internal only
}

interface VerifiedKitchenDetails {
  actualAddress: string;
  coordinatorId: string;
  verificationStatus: 'pending' | 'verified' | 'suspended';
  emergencyContacts: Contact[];
}

interface KitchenInventory {
  kitchenId: string;
  ingredients: IngredientItem[];
  lastUpdated: Date;
}

interface IngredientItem {
  name: string;
  quantity: number;
  unit: string;
  expiryDate?: Date;
  culturalContext?: string;  // e.g., "halal", "kosher", "vegan"
}
```

**API Endpoints:**
- `POST /api/kitchens` - Create new kitchen (requires verification)
- `GET /api/kitchens/public` - List kitchens with public info only
- `PATCH /api/kitchens/{id}/capacity` - Update capacity
- `POST /api/kitchens/{id}/inventory` - Log ingredients
- `POST /api/kitchens/{id}/shutdown` - Emergency shutdown

### 2. Food Rescue and Donation Module

**Responsibilities:**
- Log surplus food from donors
- Calculate expiry urgency
- Track donation lifecycle from logging to distribution
- Prioritize ingredients over cash

**Key Interfaces:**

```typescript
interface Donation {
  id: string;
  donorId: string;
  foodType: 'prepared_meal' | 'ingredients' | 'packaged';
  items: FoodItem[];
  pickupWindow: TimeWindow;
  expiryUrgency: 'immediate' | 'today' | 'this_week';
  status: 'available' | 'claimed' | 'picked_up' | 'distributed';
  assignedVolunteerId?: string;
}

interface FoodItem {
  name: string;
  quantity: number;
  unit: string;
  estimatedExpiry?: Date;
  storageRequirements?: string;
}

interface TimeWindow {
  start: Date;
  end: Date;
  timezone: string;
}
```

**API Endpoints:**
- `POST /api/donations` - Log surplus food
- `GET /api/donations/available` - List available donations
- `PATCH /api/donations/{id}/claim` - Volunteer claims pickup
- `PATCH /api/donations/{id}/complete` - Mark pickup complete

### 3. Pickup Hub and Distribution Module

**Responsibilities:**
- Manage pickup hub locations and schedules
- Generate and verify distribution tokens
- Handle appointment windows
- Support trusted proxy pickup

**Key Interfaces:**

```typescript
interface PickupHub {
  id: string;
  discreteName: string;
  approximateLocation: string;
  appointmentWindows: TimeWindow[];
  capacity: number;
  status: 'active' | 'paused' | 'closed';
}

interface DistributionToken {
  token: string;  // Unique code, no personal info
  mealAllocation: MealAllocation;
  pickupHubId: string;
  appointmentWindow: TimeWindow;
  status: 'active' | 'used' | 'expired';
  allowsProxy: boolean;
}

interface MealAllocation {
  id: string;
  kitchenId: string;
  mealCount: number;
  dietaryNotes?: string;  // Optional, never required
  createdAt: Date;
}
```

**API Endpoints:**
- `POST /api/pickup-hubs` - Create pickup hub
- `GET /api/pickup-hubs/active` - List active hubs with schedules
- `POST /api/tokens/generate` - Generate distribution token
- `POST /api/tokens/verify` - Verify token at pickup
- `PATCH /api/tokens/{token}/collect` - Mark meal collected

### 4. Delivery Exception Module

**Responsibilities:**
- Handle delivery requests with dignity
- Support approval workflow without requiring proof
- Track delivery tasks for volunteers
- Never rank or score requests

**Key Interfaces:**

```typescript
interface DeliveryRequest {
  id: string;
  requestedBy: string;  // Anonymous identifier
  reason: string;  // Stated reason, never verified
  urgency: 'standard' | 'urgent';
  status: 'pending' | 'approved' | 'declined' | 'completed';
  approvedBy?: string;
  assignedVolunteerId?: string;
  discreteLocation: string;  // Vague enough for safety
}

interface DeliveryTask {
  id: string;
  deliveryRequestId: string;
  volunteerId: string;
  mealAllocation: MealAllocation;
  deliveryWindow: TimeWindow;
  status: 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  completedAt?: Date;
}
```

**API Endpoints:**
- `POST /api/delivery-requests` - Submit delivery request
- `GET /api/delivery-requests/pending` - List pending requests (coordinators only)
- `PATCH /api/delivery-requests/{id}/approve` - Approve delivery
- `POST /api/delivery-tasks` - Create delivery task
- `PATCH /api/delivery-tasks/{id}/complete` - Mark delivery complete

### 5. Volunteer Coordination Module

**Responsibilities:**
- Manage volunteer availability and tasks
- Support task claiming and completion
- Allow pausing without penalty
- Track volunteer safety and wellbeing

**Key Interfaces:**

```typescript
interface Volunteer {
  id: string;
  name: string;
  contactInfo: ContactInfo;
  availability: 'active' | 'paused' | 'inactive';
  skills: string[];  // e.g., "driver", "kitchen_help"
  safetyNotes?: string;
}

interface VolunteerTask {
  id: string;
  type: 'food_pickup' | 'delivery' | 'kitchen_support';
  volunteerId?: string;
  status: 'available' | 'claimed' | 'in_progress' | 'completed' | 'cancelled';
  details: TaskDetails;
  claimedAt?: Date;
  completedAt?: Date;
}

interface TaskDetails {
  description: string;
  location: string;
  timeWindow: TimeWindow;
  safetyConsiderations?: string;
}
```

**API Endpoints:**
- `POST /api/volunteers` - Register volunteer
- `PATCH /api/volunteers/{id}/availability` - Update availability
- `GET /api/tasks/available` - List available tasks
- `PATCH /api/tasks/{id}/claim` - Claim task
- `PATCH /api/tasks/{id}/unclaim` - Unclaim task (no penalty)
- `PATCH /api/tasks/{id}/complete` - Mark task complete

### 6. Chuma AI - Shortage Prediction Service

**Responsibilities:**
- Analyze historical meal distribution data
- Generate 7-day shortage predictions using time series forecasting
- Provide confidence levels and explanations
- Support human override

**ML Approach:**
- Time series forecasting using ARIMA, Prophet, or LSTM models
- Features: historical demand, day of week, known events, kitchen capacity
- Output: predicted meal demand per day with confidence intervals

**Key Interfaces:**

```python
class ShortagePrediction:
    prediction_id: str
    pilot_zone_id: str
    forecast_period: List[DateRange]
    predicted_demand: List[DemandForecast]
    confidence_level: float  # 0.0 to 1.0
    explanation: str
    generated_at: datetime
    overridden: bool = False
    override_reason: Optional[str] = None

class DemandForecast:
    date: date
    predicted_meals: int
    confidence_interval: Tuple[int, int]  # (lower, upper)
    factors: List[str]  # Explanatory factors
```

**API Endpoints:**
- `POST /api/chuma/predict-shortage` - Generate shortage prediction
- `GET /api/chuma/predictions/{zone_id}` - Get predictions for zone
- `PATCH /api/chuma/predictions/{id}/override` - Override prediction

### 7. Chuma AI - Donation Routing Service

**Responsibilities:**
- Analyze surplus donations and kitchen needs
- Suggest optimal routing based on proximity, urgency, and capacity
- Explain routing logic clearly
- Allow manual override

**ML Approach:**
- Multi-criteria optimization considering:
  - Geographic proximity (minimize travel time)
  - Expiry urgency (prioritize soon-to-expire items)
  - Kitchen capacity and current inventory
  - Cultural food matching
- Algorithm: Weighted scoring with explainable factors

**Key Interfaces:**

```python
class RoutingSuggestion:
    suggestion_id: str
    donation_id: str
    recommended_kitchen_id: str
    alternative_kitchens: List[KitchenScore]
    reasoning: str
    factors: Dict[str, float]  # e.g., {"proximity": 0.8, "urgency": 0.9}
    generated_at: datetime
    accepted: Optional[bool] = None

class KitchenScore:
    kitchen_id: str
    score: float
    proximity_km: float
    capacity_available: int
    cultural_match: bool
```

**API Endpoints:**
- `POST /api/chuma/route-donation` - Get routing suggestion
- `PATCH /api/chuma/routing/{id}/accept` - Accept suggestion
- `PATCH /api/chuma/routing/{id}/override` - Override with manual choice

### 8. Chuma AI - Nutrition Recommendation Service

**Responsibilities:**
- Suggest nutritious meals using available ingredients
- Respect cultural food practices
- Explain nutritional reasoning without moralizing
- Support free rejection or modification

**ML Approach:**
- Recipe matching based on available ingredients
- Nutritional scoring using standard dietary guidelines
- Cultural context filtering (halal, kosher, vegan, regional cuisines)
- No ranking by "worthiness" - all suggestions are equally valid

**Key Interfaces:**

```python
class NutritionSuggestion:
    suggestion_id: str
    kitchen_id: str
    suggested_meals: List[MealSuggestion]
    based_on_inventory: List[str]  # Ingredient IDs
    generated_at: datetime
    accepted: Optional[bool] = None

class MealSuggestion:
    meal_name: str
    ingredients_needed: List[IngredientAmount]
    estimated_servings: int
    nutritional_highlights: List[str]  # e.g., "high protein", "vitamin C"
    cultural_context: Optional[str]
    preparation_notes: str
    explanation: str  # Why this meal makes sense

class IngredientAmount:
    ingredient_id: str
    amount: float
    unit: str
```

**API Endpoints:**
- `POST /api/chuma/suggest-meals` - Get meal suggestions
- `PATCH /api/chuma/meals/{id}/accept` - Accept suggestion
- `PATCH /api/chuma/meals/{id}/reject` - Reject suggestion (no explanation required)

## Data Models

### Core Entities

**User Roles:**
```typescript
enum UserRole {
  COORDINATOR = 'coordinator',
  KITCHEN_LEAD = 'kitchen_lead',
  VOLUNTEER = 'volunteer',
  DONOR = 'donor'
}

interface User {
  id: string;
  role: UserRole;
  contactInfo: ContactInfo;
  createdAt: Date;
  lastActive: Date;
}

interface ContactInfo {
  phone?: string;
  email?: string;
  preferredMethod: 'phone' | 'email' | 'sms';
}
```

**Pilot Zone:**
```typescript
interface PilotZone {
  id: string;
  name: string;
  boundaries: GeoJSON;  // Geographic boundaries
  safeZones: GeoJSON[];
  riskZones: GeoJSON[];
  curfewTimes?: TimeWindow[];
  status: 'active' | 'paused' | 'emergency';
  coordinatorId: string;
}
```

**Metrics and Accountability:**
```typescript
interface DignityMetrics {
  zoneId: string;
  period: DateRange;
  optOutCount: number;
  incidentReports: number;
  recipientFeedback: FeedbackSummary;
}

interface ReliabilityMetrics {
  zoneId: string;
  period: DateRange;
  kitchenUptimePercent: number;
  averageRecoveryTimeMinutes: number;
  outageCount: number;
}

interface NourishmentMetrics {
  zoneId: string;
  period: DateRange;
  mealsDistributed: number;
  missedMealDaysReduced: number;
  culturalRespectScore: number;  // Based on feedback
}

interface ChumaAccountability {
  period: DateRange;
  overrideRate: number;  // Percentage of suggestions overridden
  explanationClarityScore: number;  // Based on user feedback
  biasCheckResults: BiasCheckSummary;
  harmPreventionIncidents: number;
}
```

### Database Schema

**Key Tables:**
- `users` - All user accounts with roles
- `pilot_zones` - Pilot zone configurations
- `kitchens` - Kitchen information (public and verified layers)
- `kitchen_inventory` - Current ingredient inventory
- `pickup_hubs` - Pickup hub locations and schedules
- `donations` - Surplus food donations
- `distribution_tokens` - Anonymous meal pickup tokens
- `delivery_requests` - Delivery exception requests
- `delivery_tasks` - Assigned delivery tasks
- `volunteer_tasks` - All volunteer tasks
- `chuma_predictions` - Shortage predictions
- `chuma_routing` - Donation routing suggestions
- `chuma_nutrition` - Meal suggestions
- `metrics_dignity` - Dignity-centered metrics
- `metrics_reliability` - Reliability metrics
- `metrics_nourishment` - Nourishment metrics
- `metrics_chuma` - Chuma accountability metrics

**Privacy Considerations:**
- No recipient names or identifying information stored
- Distribution tokens are cryptographically random
- Delivery locations stored as approximate/discrete only
- All sensitive data encrypted at rest
- Audit logs for access to verified kitchen details

## Error Handling

### Offline and Network Failures

**Strategy:**
- Queue all write operations locally when offline
- Display clear offline status indicator
- Allow read-only access to cached data
- Sync queued operations when connection returns
- Resolve conflicts by prioritizing human decisions over system state

**Implementation:**
- Service Worker for PWA offline support
- IndexedDB for local data caching
- Conflict resolution API endpoint
- Manual conflict resolution UI for coordinators

### Data Conflicts

**Conflict Scenarios:**
1. Kitchen capacity updated offline by multiple coordinators
2. Same donation claimed by multiple volunteers offline
3. Token used at multiple hubs during network partition

**Resolution Strategy:**
- Last-write-wins for capacity updates (with notification)
- First-claim-wins for task assignments (others notified)
- Token single-use enforced server-side (offline uses flagged for review)

### Chuma AI Failures

**Failure Modes:**
- ML service unavailable
- Prediction confidence too low
- Routing algorithm finds no viable solution
- Nutrition suggestions fail to generate

**Handling:**
- Always provide fallback to manual operation
- Display clear error messages without technical jargon
- Log failures for later analysis
- Never block critical operations due to AI failure

### Safety and Emergency Situations

**Emergency Shutdown:**
- Instant kitchen/hub shutdown capability
- Broadcast notifications to all volunteers
- Automatic task cancellation
- Clear resumption protocol

**Volunteer Safety:**
- Panic button in volunteer interface
- Automatic task reassignment if volunteer doesn't check in
- Safety zone validation before task assignment
- Curfew enforcement in task scheduling

## Testing Strategy

### Overview

Testing for Takia follows a dual approach combining unit tests for specific scenarios and property-based tests for universal correctness properties. Both are essential for ensuring the system works reliably under crisis conditions while maintaining dignity.

### Unit Testing

Unit tests focus on:
- Specific examples demonstrating correct behavior
- Edge cases (empty inputs, boundary values, expired tokens)
- Error conditions (network failures, invalid data, conflicts)
- Integration points between modules
- Safety-critical workflows (emergency shutdown, volunteer safety)

**Testing Framework:** Jest for TypeScript/JavaScript, pytest for Python

**Key Areas:**
- Token generation and verification
- Offline queue and sync logic
- Conflict resolution algorithms
- Emergency shutdown cascades
- Privacy data filtering (public vs. verified layers)

### Property-Based Testing

Property-based tests verify universal properties across many randomly generated inputs. Each test runs a minimum of 100 iterations to ensure comprehensive coverage.

**Testing Framework:** fast-check for TypeScript, Hypothesis for Python

**Test Tagging:** Each property test must include a comment referencing the design property:
```typescript
// Feature: takia-mvp-platform, Property 1: Token uniqueness
```

**Configuration:**
- Minimum 100 iterations per property test
- Shrinking enabled to find minimal failing cases
- Seed logging for reproducibility
- Timeout protection for long-running tests

### Integration Testing

Integration tests verify:
- End-to-end workflows (donation → pickup → distribution)
- Multi-user scenarios (concurrent task claiming)
- Offline-to-online transitions
- Chuma AI integration with core system

### Crisis Simulation Testing

Special test scenarios for crisis conditions:
- Network partitions and reconnection
- Partial system availability
- High load during emergency
- Rapid kitchen shutdown and recovery

### Chuma AI Testing

ML-specific testing:
- Model accuracy on historical data
- Prediction confidence calibration
- Routing algorithm fairness (no bias)
- Explanation quality (human evaluation)
- Override rate monitoring



## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system. Essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Distribution token uniqueness
*For any* set of meal assignments created by the system, all generated distribution tokens must be unique with no collisions.
**Validates: Requirements 3.1**

### Property 2: Kitchen capacity persistence
*For any* valid capacity update by a Kitchen_Lead, the new capacity value must be retrievable from the database and reflected in subsequent API responses.
**Validates: Requirements 1.2**

### Property 3: Ingredient inventory storage
*For any* valid ingredient list logged by a Kitchen_Lead, all ingredients must be stored in the database and accessible for routing decisions.
**Validates: Requirements 1.3**

### Property 4: Kitchen privacy protection
*For any* kitchen in the system, the public API endpoints must return only neutral names and approximate locations, never revealing verified details like actual addresses or coordinator identities.
**Validates: Requirements 1.5, 10.3**

### Property 5: Kitchen offline status propagation
*For any* kitchen marked as offline, the public status must update immediately while keeping all verified details private.
**Validates: Requirements 1.4**

### Property 6: Donation data completeness
*For any* surplus food donation logged by a donor, the system must record and persist all required fields: food type, quantity, and pickup window.
**Validates: Requirements 2.1**

### Property 7: Expiry urgency calculation
*For any* food donation logged, the system must calculate and assign an expiry urgency level based on the food type.
**Validates: Requirements 2.2**

### Property 8: Donation claim exclusivity
*For any* donation claimed by a volunteer, the donation status must change to "assigned" and no other volunteer can claim it.
**Validates: Requirements 2.3**

### Property 9: Pickup completion tracking
*For any* completed pickup, the system must update the donation status to "picked_up" and log the rescued quantity.
**Validates: Requirements 2.4**

### Property 10: Donation type prioritization
*For any* list of donations displayed in the interface, ingredients and prepared meals must appear before cash donations.
**Validates: Requirements 2.5**

### Property 11: Token verification without identification
*For any* valid distribution token, verification must succeed using only the token string without requiring any personal identification data.
**Validates: Requirements 3.2**

### Property 12: Token verification effects
*For any* verified distribution token, the system must mark the associated meal as collected and update kitchen inventory accordingly.
**Validates: Requirements 3.3**

### Property 13: Pickup hub appointment visibility
*For any* pickup hub returned by the API, the response must include appointment windows to prevent crowding.
**Validates: Requirements 3.4**

### Property 14: Proxy pickup support
*For any* valid distribution token, the token must work for both the original recipient and any trusted proxy without distinction.
**Validates: Requirements 3.5**

### Property 15: Delivery request routing
*For any* delivery request submitted by a recipient, the system must create an approval task visible to volunteers or pilot coordinators.
**Validates: Requirements 4.1**

### Property 16: Delivery approval creates task
*For any* approved delivery request, the system must create a delivery task with appropriately discrete location information.
**Validates: Requirements 4.3**

### Property 17: Delivery completion privacy
*For any* completed delivery, the system must mark it as fulfilled without storing recipient identifying details in the database.
**Validates: Requirements 4.4**

### Property 18: No delivery request ranking
*For any* delivery request in the system, there must be no score, rank, or worthiness field associated with it.
**Validates: Requirements 4.5**

### Property 19: Task claim exclusivity
*For any* task claimed by a volunteer, the task must be assigned exclusively to that volunteer and unavailable to others.
**Validates: Requirements 5.2**

### Property 20: Task completion propagation
*For any* task marked complete by a volunteer, all related records must update and relevant parties must receive notifications.
**Validates: Requirements 5.3**

### Property 21: Paused volunteer task assignment
*For any* volunteer who pauses their availability, no new tasks must be assigned to them until they resume.
**Validates: Requirements 5.4**

### Property 22: Task unclaim without penalty
*For any* task unclaimed by a volunteer, the task must return to available status and the volunteer's status must remain unchanged.
**Validates: Requirements 5.5**

### Property 23: Shortage prediction timeframe
*For any* shortage prediction generated by Chuma, the forecast must cover exactly 7 days from the generation date.
**Validates: Requirements 6.1**

### Property 24: Prediction completeness
*For any* shortage prediction, the response must include both a confidence level and an explanation of the reasoning.
**Validates: Requirements 6.2**

### Property 25: Prediction language humility
*For any* prediction text generated by Chuma, the language must not contain absolute certainty words like "will definitely", "guaranteed", or alarm language.
**Validates: Requirements 6.4**

### Property 26: Uncertainty disclosure
*For any* prediction with confidence below a defined threshold, the response must include explicit uncertainty language.
**Validates: Requirements 6.5**

### Property 27: Routing factor completeness
*For any* routing suggestion generated by Chuma, the response must include scores for proximity, urgency, and kitchen capacity.
**Validates: Requirements 7.1**

### Property 28: Routing transparency
*For any* routing suggestion, the response must include both factor scores and a clear explanation of the reasoning.
**Validates: Requirements 7.2, 7.5**

### Property 29: Routing factor weighting
*For any* routing suggestion, the proximity and expiry urgency factors must have higher weights than other factors in the scoring algorithm.
**Validates: Requirements 7.4**

### Property 30: Meal suggestions use available inventory
*For any* meal suggestion generated by Chuma, all suggested ingredients must exist in the kitchen's current inventory.
**Validates: Requirements 8.1**

### Property 31: Cultural food practice respect
*For any* kitchen with cultural preferences defined, all meal suggestions must respect those constraints (e.g., halal, kosher, vegan).
**Validates: Requirements 8.2**

### Property 32: Nutritional explanation language
*For any* nutritional explanation in meal suggestions, the text must not contain moralizing words like "should", "must", "bad", or "unhealthy".
**Validates: Requirements 8.3**

### Property 33: No meal worthiness ranking
*For any* meal suggestion in the system, there must be no worthiness score or ranking field associated with it.
**Validates: Requirements 8.5**

### Property 34: Offline operation queueing and sync
*For any* write operation performed while offline, the operation must be queued locally and successfully synced when connectivity returns.
**Validates: Requirements 9.1**

### Property 35: Conflict resolution prioritizes humans
*For any* data conflict detected after reconnection, the resolution must prioritize human-made changes over system-generated state.
**Validates: Requirements 9.3**

### Property 36: Critical operations work offline
*For any* critical operation (task completion, emergency shutdown, capacity update), the operation must be performable without network connectivity.
**Validates: Requirements 9.5**

### Property 37: Recipient name privacy
*For any* public API endpoint, responses must never include recipient name fields or other personally identifying information.
**Validates: Requirements 10.1**

### Property 38: No required need justification
*For any* meal request or delivery request interface, there must be no required justification or explanation field for recipients.
**Validates: Requirements 10.2**

### Property 39: Opt-out without justification
*For any* recipient opt-out request, the system must process the deletion without requiring a reason field.
**Validates: Requirements 10.4**

### Property 40: Content consent requirement
*For any* content generation or photo capture involving recipients, the system must require an explicit consent flag before proceeding.
**Validates: Requirements 10.5**

### Property 41: Kitchen verification with public anonymity
*For any* kitchen added to the system, the creation workflow must require verification data while ensuring public API responses remain anonymous.
**Validates: Requirements 11.2**

### Property 42: Safety parameter persistence
*For any* pilot zone with safety parameters defined (curfew times, risk zones), the parameters must be stored and retrievable for safety checks.
**Validates: Requirements 11.4**

### Property 43: Emergency shutdown immediacy
*For any* emergency shutdown request for a kitchen or hub, the status change must take effect within 5 seconds.
**Validates: Requirements 11.5**

### Property 44: Dignity metrics completeness
*For any* dignity metrics response, the data must include opt-out rates and incident report counts.
**Validates: Requirements 12.1**

### Property 45: Reliability metrics completeness
*For any* reliability metrics response, the data must include kitchen uptime percentage and average recovery time.
**Validates: Requirements 12.2**

### Property 46: Nourishment metrics completeness
*For any* nourishment metrics response, the data must include meals distributed count and missed meal days reduced.
**Validates: Requirements 12.3**

### Property 47: Chuma accountability metrics completeness
*For any* Chuma accountability metrics response, the data must include override rates and explanation clarity scores.
**Validates: Requirements 12.4**

### Property 48: Prohibited metrics absence
*For any* metrics API endpoint, responses must never include growth metrics, engagement scores, or donor visibility rankings.
**Validates: Requirements 12.5**
