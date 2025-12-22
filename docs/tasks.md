# Implementation Plan: Takia MVP Platform

## Overview

This implementation plan breaks down the Takia MVP Platform into discrete, testable tasks. The system will be built incrementally, starting with core infrastructure, then adding modules one by one, with testing integrated throughout. The implementation uses TypeScript/Next.js for the frontend and Python/FastAPI for the backend services.

## Tasks

- [x] 1. Set up project structure and core infrastructure
  - [x] Create monorepo structure with Next.js app and FastAPI services
  - [x] Configure TypeScript, ESLint, and Prettier for frontend
  - [x] Configure Python environment with FastAPI, pytest, and Hypothesis
  - [x] Set up PostgreSQL database with initial schema
  - [x] Configure environment variables and secrets management
  - [x] Set up testing frameworks: Jest + fast-check for TypeScript, pytest + Hypothesis for Python
  - _Requirements: All (foundational)_

- [x] 2. Implement authentication and user management
  - [x] 2.1 Create user database schema and models
    - [x] Define User, UserRole, and ContactInfo tables
    - [x] Implement database migrations
    - _Requirements: 1.1, 5.1, 11.1_
  
  - [x] 2.2 Build authentication API endpoints
    - [x] Implement login, logout, and session management
    - [x] Add role-based access control middleware
    - _Requirements: 1.1, 5.1_
  
  - [ ] 2.3 (OPTIONAL) Write property tests for authentication
    - **Property 2: Kitchen capacity persistence** (verify user sessions persist correctly)
    - **Validates: Requirements 1.2**
  
  - [ ] 2.4 (OPTIONAL) Write unit tests for authentication
    - Test login with valid/invalid credentials
    - Test role-based access control
    - Test session expiration
    - _Requirements: 1.1, 5.1_

- [x] 3. Implement kitchen management module
  - [x] 3.1 Create kitchen database schema
    - [x] Define Kitchen, VerifiedKitchenDetails, and KitchenInventory tables
    - [x] Implement public vs. verified data separation
    - _Requirements: 1.1, 1.5, 10.3_
  
  - [x] 3.2 Build kitchen API endpoints
    - [x] POST /api/kitchens - Create kitchen with verification
    - [x] GET /api/kitchens/public - List kitchens (public data only)
    - [x] PATCH /api/kitchens/{id}/capacity - Update capacity
    - [x] POST /api/kitchens/{id}/inventory - Log ingredients
    - [x] POST /api/kitchens/{id}/shutdown - Emergency shutdown
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 11.5_
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 11.5_
  
  - [ ] 3.3 (OPTIONAL) Write property tests for kitchen privacy
    - **Property 4: Kitchen privacy protection**
    - **Validates: Requirements 1.5, 10.3**
  
  - [ ] 3.4 (OPTIONAL) Write property tests for kitchen operations
    - **Property 2: Kitchen capacity persistence**
    - **Property 3: Ingredient inventory storage**
    - **Property 5: Kitchen offline status propagation**
    - **Validates: Requirements 1.2, 1.3, 1.4**
  
  - [ ] 3.5 (OPTIONAL) Write property test for emergency shutdown
    - **Property 43: Emergency shutdown immediacy**
    - **Validates: Requirements 11.5**
  
  - [ ] 3.6 (OPTIONAL) Write unit tests for kitchen management
    - Test kitchen creation with verification workflow
    - Test capacity updates and notifications
    - Test inventory logging
    - Test emergency shutdown cascade
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 11.5_

- [x] 4. Checkpoint - Ensure all tests pass
  - [x] Verify models import correctly
  - [x] Verify API endpoints are accessible
  - [x] Check database schema is valid

- [ ] 5. Implement food rescue and donation module
  - [ ] 5.1 Create donation database schema
    - Define Donation, FoodItem, and TimeWindow tables
    - Implement expiry urgency calculation logic
    - _Requirements: 2.1, 2.2_
  
  - [ ] 5.2 Build donation API endpoints
    - POST /api/donations - Log surplus food
    - GET /api/donations/available - List available donations
    - PATCH /api/donations/{id}/claim - Volunteer claims pickup
    - PATCH /api/donations/{id}/complete - Mark pickup complete
    - _Requirements: 2.1, 2.3, 2.4_
  
  - [ ] 5.3 (OPTIONAL) Write property tests for donation operations
    - **Property 6: Donation data completeness**
    - **Property 7: Expiry urgency calculation**
    - **Property 8: Donation claim exclusivity**
    - **Property 9: Pickup completion tracking**
    - **Validates: Requirements 2.1, 2.2, 2.3, 2.4**
  
  - [ ] 5.4 (OPTIONAL) Write property test for donation prioritization
    - **Property 10: Donation type prioritization**
    - **Validates: Requirements 2.5**
  
  - [ ] 5.5 (OPTIONAL) Write unit tests for donation module
    - Test donation logging with various food types
    - Test expiry urgency edge cases
    - Test concurrent claim attempts
    - Test pickup completion workflow
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 6. Implement pickup hub and distribution token module
  - [ ] 6.1 Create pickup hub and token database schema
    - Define PickupHub, DistributionToken, and MealAllocation tables
    - Implement cryptographically secure token generation
    - _Requirements: 3.1, 3.4_
  
  - [ ] 6.2 Build pickup hub API endpoints
    - POST /api/pickup-hubs - Create pickup hub
    - GET /api/pickup-hubs/active - List active hubs with schedules
    - POST /api/tokens/generate - Generate distribution token
    - POST /api/tokens/verify - Verify token at pickup
    - PATCH /api/tokens/{token}/collect - Mark meal collected
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  
  - [ ] 6.3 (OPTIONAL) Write property tests for token operations
    - **Property 1: Distribution token uniqueness**
    - **Property 11: Token verification without identification**
    - **Property 12: Token verification effects**
    - **Property 14: Proxy pickup support**
    - **Validates: Requirements 3.1, 3.2, 3.3, 3.5**
  
  - [ ] 6.4 (OPTIONAL) Write property test for pickup hub visibility
    - **Property 13: Pickup hub appointment visibility**
    - **Validates: Requirements 3.4**
  
  - [ ] 6.5 (OPTIONAL) Write unit tests for pickup hub module
    - Test token generation uniqueness
    - Test token verification with valid/invalid tokens
    - Test token expiration
    - Test proxy pickup scenarios
    - Test meal collection workflow
    - _Requirements: 3.1, 3.2, 3.3, 3.5_

- [ ] 7. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 8. Implement delivery exception module
  - [ ] 8.1 Create delivery request and task database schema
    - Define DeliveryRequest and DeliveryTask tables
    - Ensure no ranking or scoring fields exist
    - _Requirements: 4.1, 4.5_
  
  - [ ] 8.2 Build delivery API endpoints
    - POST /api/delivery-requests - Submit delivery request
    - GET /api/delivery-requests/pending - List pending requests
    - PATCH /api/delivery-requests/{id}/approve - Approve delivery
    - POST /api/delivery-tasks - Create delivery task
    - PATCH /api/delivery-tasks/{id}/complete - Mark delivery complete
    - _Requirements: 4.1, 4.3, 4.4_
  
  - [ ] 8.3 (OPTIONAL) Write property tests for delivery operations
    - **Property 15: Delivery request routing**
    - **Property 16: Delivery approval creates task**
    - **Property 17: Delivery completion privacy**
    - **Property 18: No delivery request ranking**
    - **Validates: Requirements 4.1, 4.3, 4.4, 4.5**
  
  - [ ] 8.4 (OPTIONAL) Write unit tests for delivery module
    - Test delivery request submission
    - Test approval workflow
    - Test delivery task creation with discrete locations
    - Test completion without storing recipient details
    - _Requirements: 4.1, 4.3, 4.4_

- [ ] 9. Implement volunteer coordination module
  - [ ] 9.1 Create volunteer and task database schema
    - Define Volunteer, VolunteerTask, and TaskDetails tables
    - Implement task assignment logic
    - _Requirements: 5.1, 5.2_
  
  - [ ] 9.2 Build volunteer API endpoints
    - POST /api/volunteers - Register volunteer
    - PATCH /api/volunteers/{id}/availability - Update availability
    - GET /api/tasks/available - List available tasks
    - PATCH /api/tasks/{id}/claim - Claim task
    - PATCH /api/tasks/{id}/unclaim - Unclaim task
    - PATCH /api/tasks/{id}/complete - Mark task complete
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
  
  - [ ] 9.3 (OPTIONAL) Write property tests for volunteer operations
    - **Property 19: Task claim exclusivity**
    - **Property 20: Task completion propagation**
    - **Property 21: Paused volunteer task assignment**
    - **Property 22: Task unclaim without penalty**
    - **Validates: Requirements 5.2, 5.3, 5.4, 5.5**
  
  - [ ] 9.4 (OPTIONAL) Write unit tests for volunteer module
    - Test volunteer registration
    - Test availability updates
    - Test concurrent task claims
    - Test task completion notifications
    - Test unclaim without penalty
    - _Requirements: 5.1, 5.2, 5.3, 5.5_

- [ ] 10. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 11. Implement Chuma AI - Shortage Prediction Service
  - [ ] 11.1 Set up ML service infrastructure
    - Create separate FastAPI app for Chuma services
    - Set up PyTorch/TensorFlow environment
    - Configure Pandas for data preparation
    - _Requirements: 6.1_
  
  - [ ] 11.2 Implement shortage prediction model
    - Build time series forecasting model (ARIMA, Prophet, or LSTM)
    - Implement 7-day prediction generation
    - Add confidence level calculation
    - Generate human-readable explanations
    - _Requirements: 6.1, 6.2, 6.5_
  
  - [ ] 11.3 Build shortage prediction API endpoints
    - POST /api/chuma/predict-shortage - Generate prediction
    - GET /api/chuma/predictions/{zone_id} - Get predictions
    - PATCH /api/chuma/predictions/{id}/override - Override prediction
    - _Requirements: 6.1, 6.3_
  
  - [ ] 11.4 (OPTIONAL) Write property tests for shortage predictions
    - **Property 23: Shortage prediction timeframe**
    - **Property 24: Prediction completeness**
    - **Property 25: Prediction language humility**
    - **Property 26: Uncertainty disclosure**
    - **Validates: Requirements 6.1, 6.2, 6.4, 6.5**
  
  - [ ] 11.5 (OPTIONAL) Write unit tests for shortage prediction
    - Test prediction generation with various historical data
    - Test confidence level calculation
    - Test explanation generation
    - Test override functionality
    - _Requirements: 6.1, 6.2, 6.3, 6.5_

- [ ] 12. Implement Chuma AI - Donation Routing Service
  - [ ] 12.1 Implement routing algorithm
    - Build multi-criteria optimization for proximity, urgency, capacity
    - Implement weighted scoring with explainable factors
    - Add cultural food matching logic
    - _Requirements: 7.1, 7.4_
  
  - [ ] 12.2 Build donation routing API endpoints
    - POST /api/chuma/route-donation - Get routing suggestion
    - PATCH /api/chuma/routing/{id}/accept - Accept suggestion
    - PATCH /api/chuma/routing/{id}/override - Override with manual choice
    - _Requirements: 7.1, 7.3_
  
  - [ ] 12.3 (OPTIONAL) Write property tests for donation routing
    - **Property 27: Routing factor completeness**
    - **Property 28: Routing transparency**
    - **Property 29: Routing factor weighting**
    - **Validates: Requirements 7.1, 7.2, 7.4, 7.5**
  
  - [ ] 12.4 (OPTIONAL) Write unit tests for donation routing
    - Test routing with various donation and kitchen combinations
    - Test proximity calculations
    - Test urgency prioritization
    - Test cultural matching
    - Test override functionality
    - _Requirements: 7.1, 7.3, 7.4_

- [ ] 13. Implement Chuma AI - Nutrition Recommendation Service
  - [ ] 13.1 Implement nutrition recommendation logic
    - Build recipe matching based on available ingredients
    - Implement nutritional scoring using dietary guidelines
    - Add cultural context filtering
    - Ensure no moralizing language in explanations
    - _Requirements: 8.1, 8.2, 8.3_
  
  - [ ] 13.2 Build nutrition recommendation API endpoints
    - POST /api/chuma/suggest-meals - Get meal suggestions
    - PATCH /api/chuma/meals/{id}/accept - Accept suggestion
    - PATCH /api/chuma/meals/{id}/reject - Reject suggestion
    - _Requirements: 8.1, 8.4_
  
  - [ ] 13.3 (OPTIONAL) Write property tests for nutrition recommendations
    - **Property 30: Meal suggestions use available inventory**
    - **Property 31: Cultural food practice respect**
    - **Property 32: Nutritional explanation language**
    - **Property 33: No meal worthiness ranking**
    - **Validates: Requirements 8.1, 8.2, 8.3, 8.5**
  
  - [ ] 13.4 (OPTIONAL) Write unit tests for nutrition recommendations
    - Test meal suggestions with various inventories
    - Test cultural preference filtering
    - Test explanation language validation
    - Test rejection without required explanation
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

- [ ] 14. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 15. Implement crisis-ready offline operations
  - [ ] 15.1 Set up Progressive Web App (PWA) infrastructure
    - Configure Next.js for PWA support
    - Implement Service Worker for offline caching
    - Set up IndexedDB for local data storage
    - _Requirements: 9.1, 9.5_
  
  - [ ] 15.2 Implement offline operation queueing
    - Build local queue for write operations
    - Implement sync logic when connection returns
    - Add conflict detection and resolution
    - _Requirements: 9.1, 9.3_
  
  - [ ] 15.3 Build offline UI indicators
    - Add offline status display
    - Show available actions when offline
    - Implement sync progress indicators
    - _Requirements: 9.2_
  
  - [ ] 15.4 (OPTIONAL) Write property tests for offline operations
    - **Property 34: Offline operation queueing and sync**
    - **Property 35: Conflict resolution prioritizes humans**
    - **Property 36: Critical operations work offline**
    - **Validates: Requirements 9.1, 9.3, 9.5**
  
  - [ ] 15.5 (OPTIONAL) Write unit tests for offline operations
    - Test operation queueing while offline
    - Test sync when connection returns
    - Test conflict resolution scenarios
    - Test critical operations work offline
    - _Requirements: 9.1, 9.3, 9.5_

- [ ] 16. Implement privacy and dignity protection features
  - [ ] 16.1 Implement privacy filters for public APIs
    - Add middleware to strip recipient names from responses
    - Ensure kitchen details remain anonymous publicly
    - Validate no personal data leaks in public endpoints
    - _Requirements: 10.1, 10.3_
  
  - [ ] 16.2 Implement opt-out and consent features
    - Build opt-out workflow without required justification
    - Add consent flags for content generation
    - Implement immediate data deletion on opt-out
    - _Requirements: 10.4, 10.5_
  
  - [ ] 16.3 Remove required justification fields
    - Ensure meal requests have no required explanation
    - Ensure delivery requests don't require proof
    - Validate no forced explanations in recipient interfaces
    - _Requirements: 10.2, 4.2_
  
  - [ ] 16.4 (OPTIONAL) Write property tests for privacy protection
    - **Property 37: Recipient name privacy**
    - **Property 38: No required need justification**
    - **Property 39: Opt-out without justification**
    - **Property 40: Content consent requirement**
    - **Validates: Requirements 10.1, 10.2, 10.4, 10.5**
  
  - [ ] 16.5 (OPTIONAL) Write unit tests for privacy features
    - Test public API responses contain no personal data
    - Test opt-out workflow
    - Test consent requirements
    - Test no required justification fields
    - _Requirements: 10.1, 10.2, 10.4, 10.5_

- [ ] 17. Implement pilot zone setup and management
  - [ ] 17.1 Create pilot zone database schema
    - Define PilotZone table with boundaries and safety parameters
    - Implement GeoJSON support for geographic data
    - _Requirements: 11.1, 11.4_
  
  - [ ] 17.2 Build pilot zone API endpoints
    - POST /api/pilot-zones - Create pilot zone
    - PATCH /api/pilot-zones/{id}/boundaries - Update boundaries
    - PATCH /api/pilot-zones/{id}/safety - Update safety parameters
    - POST /api/pilot-zones/{id}/emergency - Emergency zone shutdown
    - _Requirements: 11.1, 11.4, 11.5_
  
  - [ ] 17.3 (OPTIONAL) Write property tests for pilot zone operations
    - **Property 41: Kitchen verification with public anonymity**
    - **Property 42: Safety parameter persistence**
    - **Validates: Requirements 11.2, 11.4**
  
  - [ ] 17.4 (OPTIONAL) Write unit tests for pilot zone management
    - Test zone creation with boundaries
    - Test safety parameter updates
    - Test emergency shutdown
    - _Requirements: 11.1, 11.4, 11.5_

- [ ] 18. Implement metrics and accountability dashboard
  - [ ] 18.1 Create metrics database schema
    - Define DignityMetrics, ReliabilityMetrics, NourishmentMetrics, ChumaAccountability tables
    - Ensure no growth or engagement metric fields
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_
  
  - [ ] 18.2 Build metrics calculation logic
    - Implement dignity metrics calculation
    - Implement reliability metrics calculation
    - Implement nourishment metrics calculation
    - Implement Chuma accountability metrics calculation
    - _Requirements: 12.1, 12.2, 12.3, 12.4_
  
  - [ ] 18.3 Build metrics API endpoints
    - GET /api/metrics/dignity - Get dignity metrics
    - GET /api/metrics/reliability - Get reliability metrics
    - GET /api/metrics/nourishment - Get nourishment metrics
    - GET /api/metrics/chuma - Get Chuma accountability metrics
    - _Requirements: 12.1, 12.2, 12.3, 12.4_
  
  - [ ] 18.4 (OPTIONAL) Write property tests for metrics
    - **Property 44: Dignity metrics completeness**
    - **Property 45: Reliability metrics completeness**
    - **Property 46: Nourishment metrics completeness**
    - **Property 47: Chuma accountability metrics completeness**
    - **Property 48: Prohibited metrics absence**
    - **Validates: Requirements 12.1, 12.2, 12.3, 12.4, 12.5**
  
  - [ ] 18.5 (OPTIONAL) Write unit tests for metrics
    - Test dignity metrics calculation
    - Test reliability metrics calculation
    - Test nourishment metrics calculation
    - Test Chuma metrics calculation
    - Test prohibited metrics are never returned
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

- [ ] 19. Build frontend UI components
  - [ ] 19.1 Create shared UI component library
    - Set up shadcn/ui components
    - Create custom components for tokens, tasks, and metrics
    - Implement Framer Motion animations
    - _Requirements: All (UI foundation)_
  
  - [ ] 19.2 Build Kitchen Coordinator dashboard
    - Kitchen status and capacity management
    - Inventory logging interface
    - Meal suggestion display
    - Emergency shutdown button
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 8.1, 11.5_
  
  - [ ] 19.3 Build Volunteer dashboard
    - Available tasks list
    - Task claiming interface
    - Task completion workflow
    - Availability toggle
    - _Requirements: 5.1, 5.2, 5.3, 5.4_
  
  - [ ] 19.4 Build Donor interface
    - Surplus food logging form
    - Donation status tracking
    - Pickup confirmation
    - _Requirements: 2.1, 2.3, 2.4_
  
  - [ ] 19.5 Build Pilot Coordinator dashboard
    - Zone management interface
    - Kitchen and hub oversight
    - Delivery request approvals
    - Metrics dashboard
    - Chuma prediction and routing displays
    - _Requirements: 11.1, 4.1, 6.1, 7.1, 12.1, 12.2, 12.3, 12.4_
  
  - [ ] 19.6 Build Recipient interface
    - Token display and instructions
    - Delivery request form
    - Opt-out option
    - _Requirements: 3.1, 4.1, 10.4_

- [ ] 20. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 21. Integration and end-to-end testing
  - [ ] 21.1 (OPTIONAL) Write integration tests for complete workflows
    - Test donation → pickup → distribution flow
    - Test delivery request → approval → completion flow
    - Test kitchen shutdown cascade
    - Test offline → online sync flow
    - _Requirements: All_
  
  - [ ] 21.2 (OPTIONAL) Write crisis simulation tests
    - Test network partition scenarios
    - Test partial system availability
    - Test rapid emergency shutdown
    - _Requirements: 9.1, 9.3, 9.5, 11.5_

- [ ] 22. Documentation and deployment preparation
  - [ ] 22.1 Write API documentation
    - Document all API endpoints with examples
    - Create OpenAPI/Swagger specs
    - _Requirements: All_
  
  - [ ] 22.2 Write deployment documentation
    - Document deployment process
    - Create environment setup guide
    - Document paper-based fallback workflows
    - _Requirements: 9.4_
  
  - [ ] 22.3 Create operator training materials
    - Write dignity protocol document
    - Create volunteer safety guide
    - Document emergency procedures
    - _Requirements: 10.1, 10.2, 11.5_

- [ ] 23. Final checkpoint - Ensure all tests pass and system is ready
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with (OPTIONAL) can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at reasonable breaks
- Property tests validate universal correctness properties with minimum 100 iterations
- Unit tests validate specific examples, edge cases, and error conditions
- Both testing approaches are complementary and necessary for comprehensive coverage
- The implementation prioritizes dignity, privacy, and crisis-readiness throughout
