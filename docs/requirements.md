# Requirements Document

## Introduction

Takia is a community-led kitchen movement designed to fight food insecurity and food waste with dignity at the core. The platform connects community kitchens, volunteers, donors, and restaurants to rescue surplus food and distribute meals safely, particularly in crisis zones. Technology supports coordination, but people lead all decisions.

## Glossary

- **Kitchen**: A community-run cooking facility that prepares meals using rescued food
- **Kitchen_Lead**: The person responsible for managing a specific kitchen's operations
- **Pickup_Hub**: A discreet, safe location where recipients collect meals using appointment windows
- **Recipient**: A person receiving meals from Takia kitchens
- **Volunteer**: A person who helps with food pickup, delivery, or kitchen operations
- **Donor**: A restaurant, supplier, or individual providing surplus food or ingredients
- **Surplus_Food**: Edible food that would otherwise be discarded
- **Chuma**: The AI system that predicts shortages, routes donations, and suggests nutrition
- **Dignity_Protocol**: The non-negotiable operating standard ensuring recipient privacy and respect
- **Distribution_Token**: A code or token used instead of names for meal pickup
- **Delivery_Exception**: A delivery approved based on mobility, medical, or safety needs
- **Crisis_Zone**: An area experiencing instability, conflict, or emergency conditions
- **Pilot_Coordinator**: The person overseeing the entire pilot zone operations

## Requirements

### Requirement 1: Kitchen Management

**User Story:** As a Kitchen_Lead, I want to manage my kitchen's capacity and available supplies, so that the system can coordinate meal distribution effectively.

#### Acceptance Criteria

1. WHEN a Kitchen_Lead logs in, THE System SHALL display their kitchen's current status and capacity
2. WHEN a Kitchen_Lead updates available meal capacity, THE System SHALL persist the change and notify relevant volunteers
3. WHEN a Kitchen_Lead logs available ingredients, THE System SHALL store the inventory data for routing decisions
4. WHEN a Kitchen_Lead marks a kitchen as offline, THE System SHALL immediately update the public status without revealing sensitive details
5. THE System SHALL display only neutral kitchen names and approximate locations publicly

### Requirement 2: Food Rescue and Donation Management

**User Story:** As a Donor, I want to log surplus food availability, so that it can be rescued before becoming waste.

#### Acceptance Criteria

1. WHEN a Donor logs surplus food, THE System SHALL record the food type, quantity, and pickup window
2. WHEN surplus food is logged, THE System SHALL calculate expiry urgency based on the food type
3. WHEN a volunteer claims a pickup, THE System SHALL mark the donation as assigned and notify the Donor
4. WHEN a pickup is completed, THE System SHALL update the donation status and log the rescued quantity
5. THE System SHALL prioritize ingredients and meals over cash donations in the interface

### Requirement 3: Safe Pickup Hub Operations

**User Story:** As a Recipient, I want to collect meals from a safe pickup hub using a token, so that I can receive food with dignity and privacy.

#### Acceptance Criteria

1. WHEN a Recipient is assigned a meal, THE System SHALL generate a unique Distribution_Token
2. WHEN a Recipient arrives at a Pickup_Hub, THE System SHALL verify the token without requiring personal identification
3. WHEN a token is verified, THE System SHALL mark the meal as collected and update inventory
4. THE System SHALL display appointment windows for pickup hubs to prevent crowding
5. THE System SHALL allow trusted proxy pickup using the same token

### Requirement 4: Dignity-Based Delivery Exceptions

**User Story:** As a Volunteer, I want to approve delivery requests based on dignity and safety criteria, so that people with genuine mobility or safety needs receive meals at home.

#### Acceptance Criteria

1. WHEN a Recipient requests delivery, THE System SHALL present the request to a Volunteer or Pilot_Coordinator for approval
2. WHEN evaluating a delivery request, THE System SHALL display the stated reason without requiring proof
3. WHEN a delivery is approved, THE System SHALL create a delivery task with discreet location information
4. WHEN a delivery is completed, THE System SHALL mark it as fulfilled without storing recipient details
5. THE System SHALL never rank or score delivery requests by worthiness

### Requirement 5: Volunteer Coordination

**User Story:** As a Volunteer, I want to claim and complete tasks safely, so that I can help distribute food without risk or confusion.

#### Acceptance Criteria

1. WHEN a Volunteer logs in, THE System SHALL display available tasks including food pickup and delivery
2. WHEN a Volunteer claims a task, THE System SHALL assign it exclusively and provide necessary details
3. WHEN a Volunteer marks a task as complete, THE System SHALL update all related records and notify relevant parties
4. WHEN a Volunteer pauses their availability, THE System SHALL stop assigning them new tasks immediately
5. THE System SHALL allow volunteers to unclaim tasks without penalty

### Requirement 6: Chuma AI - Shortage Prediction

**User Story:** As a Pilot_Coordinator, I want Chuma to predict food shortages, so that I can proactively request donations before scarcity hits.

#### Acceptance Criteria

1. WHEN Chuma analyzes historical meal distribution data, THE System SHALL generate shortage predictions for the next 7 days
2. WHEN a shortage is predicted, THE System SHALL display the prediction with confidence level and explanation
3. WHEN a Pilot_Coordinator views a prediction, THE System SHALL allow them to override or adjust it
4. THE System SHALL never present predictions as certainties or alarms
5. WHEN Chuma is uncertain, THE System SHALL explicitly state the uncertainty level

### Requirement 7: Chuma AI - Donation Routing

**User Story:** As a Kitchen_Lead, I want Chuma to suggest optimal routing for surplus donations, so that food reaches the right kitchen quickly.

#### Acceptance Criteria

1. WHEN surplus food is logged, THE Chuma SHALL analyze proximity, urgency, and kitchen capacity
2. WHEN Chuma generates a routing suggestion, THE System SHALL display the reasoning clearly
3. WHEN a Kitchen_Lead views a routing suggestion, THE System SHALL allow manual override
4. THE System SHALL prioritize proximity and expiry urgency over other factors
5. THE System SHALL never hide the logic behind routing decisions

### Requirement 8: Chuma AI - Nutritional Recommendations

**User Story:** As a Kitchen_Lead, I want Chuma to suggest nutritious meals using available ingredients, so that I can plan cooking with what we have.

#### Acceptance Criteria

1. WHEN a Kitchen_Lead requests meal suggestions, THE Chuma SHALL analyze current inventory
2. WHEN generating meal suggestions, THE Chuma SHALL respect cultural food practices and preferences
3. WHEN displaying suggestions, THE System SHALL explain nutritional reasoning without moralizing
4. THE System SHALL allow Kitchen_Leads to reject or modify suggestions freely
5. THE System SHALL never shame food choices or rank meals by worthiness

### Requirement 9: Crisis-Ready Operations

**User Story:** As a Pilot_Coordinator, I want the system to work under poor connectivity and outages, so that operations continue even when infrastructure fails.

#### Acceptance Criteria

1. WHEN network connectivity is lost, THE System SHALL queue operations locally and sync when connection returns
2. WHEN critical data cannot sync, THE System SHALL display clear offline status and available actions
3. WHEN the system recovers from an outage, THE System SHALL resolve conflicts by prioritizing human decisions
4. THE System SHALL provide paper-based fallback workflows in documentation
5. THE System SHALL never block critical operations due to network issues

### Requirement 10: Privacy and Dignity Protection

**User Story:** As a Recipient, I want my identity and personal information protected, so that I can receive meals without shame or exposure.

#### Acceptance Criteria

1. THE System SHALL never store recipient names in publicly accessible records
2. THE System SHALL never require recipients to explain their need for food
3. WHEN displaying kitchen information publicly, THE System SHALL show only neutral names and approximate locations
4. WHEN a recipient opts out, THE System SHALL delete their data immediately without requiring justification
5. THE System SHALL never generate content or photos featuring recipients without explicit consent

### Requirement 11: Pilot Zone Setup and Management

**User Story:** As a Pilot_Coordinator, I want to configure the pilot zone with kitchens, hubs, and boundaries, so that operations can begin safely.

#### Acceptance Criteria

1. WHEN setting up a pilot zone, THE System SHALL allow definition of geographic boundaries and safe zones
2. WHEN adding a kitchen, THE System SHALL require verification but display it anonymously publicly
3. WHEN configuring pickup hubs, THE System SHALL allow appointment window settings
4. WHEN defining safety parameters, THE System SHALL store curfew times and risk zones
5. THE System SHALL allow emergency shutdown of any kitchen or hub instantly

### Requirement 12: Metrics and Accountability

**User Story:** As a Pilot_Coordinator, I want to track dignity-centered metrics, so that I can ensure the system serves people well without harmful optimization.

#### Acceptance Criteria

1. WHEN viewing metrics, THE System SHALL display dignity indicators including opt-out rates and incident reports
2. WHEN tracking reliability, THE System SHALL show kitchen uptime and recovery speed after disruptions
3. WHEN measuring nourishment, THE System SHALL count meals distributed and missed meal days reduced
4. WHEN evaluating Chuma, THE System SHALL display override rates and explanation clarity scores
5. THE System SHALL never display growth metrics, engagement scores, or donor visibility rankings
