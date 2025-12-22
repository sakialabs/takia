# Changelog

All notable changes to Takia platform.

---

## [0.0.1] - 2025-12-21

### 🎉 Initial Setup

**Project Structure**
- Created monorepo with frontend (Next.js) and backend (FastAPI)
- Set up TypeScript, ESLint, Prettier for frontend
- Configured Python with conda environment support
- Added testing frameworks: Jest + fast-check (frontend), pytest + Hypothesis (backend)

**Documentation**
- Created focused markdown docs (manifesto, model, pilot, chuma, visuals, database)
- Added comprehensive setup guide with conda and npm troubleshooting
- Documented complete database schema with privacy rules
- Created implementation task list with 23 major tasks

### 🔐 Authentication System

**Models**
- User model with roles (coordinator, kitchen_lead, volunteer, donor)
- ContactInfo model for privacy-separated contact details
- Password hashing with bcrypt
- JWT token authentication

**API Endpoints**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - Login with JWT token
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

**Security**
- Role-based access control middleware
- Protected endpoints with JWT verification
- Password hashing and verification
- Token expiration handling

### 🏠 Kitchen Management

**Models**
- Kitchen model (public, anonymous data only)
- VerifiedKitchenDetails (internal-only verified information)
- KitchenInventory (ingredient tracking with cultural context)
- Public/verified data separation for privacy

**API Endpoints**
- `POST /api/kitchens` - Create kitchen with verification
- `GET /api/kitchens/public` - List kitchens (public data only)
- `GET /api/kitchens/{id}` - Get kitchen details
- `PATCH /api/kitchens/{id}/capacity` - Update capacity
- `POST /api/kitchens/{id}/inventory` - Log ingredients
- `GET /api/kitchens/{id}/inventory` - Get inventory
- `POST /api/kitchens/{id}/shutdown` - Emergency shutdown

**Privacy Features**
- Neutral names only in public APIs
- Actual addresses stored separately
- Coordinator verification required
- Cultural context support (halal, kosher, vegan)

### 🎨 Design System

**Colors (Tailwind)**
- Primary: Deep Warm Brown (#4A3428)
- Background: Soft Wheat (#F5EFE6)
- Secondary: Clay Beige (#E6D6C9)
- Action: Olive Green (#6B7F5B)
- Accent: Muted Spice Orange (#C97A44)
- Warning: Warm Amber (#D4A017)
- Error: Muted Brick Red (#8F3A2B)

**Typography**
- UI/Body: Inter
- Headings: Source Serif 4
- Warm, grounded, human aesthetic

**Frontend Structure**
- Next.js 14 with App Router
- Tailwind CSS with Takia colors and dark mode
- PWA support for offline capability
- Component library with Header, Hero, About, Principles, Footer
- Theme toggle with localStorage persistence
- Smooth transitions and animations
- Full accessibility support

### 🗄️ Database

**Schema Designed**
- Users and authentication
- Kitchens with public/verified separation
- Food rescue and donations
- Distribution tokens (anonymous)
- Delivery exceptions (dignity-based)
- Volunteers and tasks
- Chuma AI predictions and routing
- Pilot zones and metrics

**Privacy Principles**
- No recipient names in public tables
- No ranking or scoring fields
- Audit trails for sensitive data access
- Soft deletes for accountability

### 📦 Configuration

**Backend**
- FastAPI with Pydantic settings
- SQLAlchemy ORM
- Alembic for migrations (ready)
- Conda environment.yml for easy setup
- Environment variable management

**Frontend**
- TypeScript strict mode
- ESLint with Next.js rules
- PostCSS with Tailwind
- Jest for testing
- .npmrc for dependency management

### 📝 Documentation Files

**Core Docs**
- `docs/manifesto.md` - Mission and principles (includes shareable version)
- `docs/model.md` - Operational model
- `docs/pilot.md` - Launch guide (includes message templates)
- `docs/chuma.md` - AI overview, visibility, language rules

**Technical Docs**
- `docs/database.md` - Complete schema
- `docs/visuals.md` - Design system
- `docs/requirements.md` - Technical requirements
- `docs/design.md` - System architecture
- `docs/tasks.md` - Implementation roadmap
- `docs/checkpoint-1.md` - First checkpoint summary

**Setup Docs**
- `SETUP.md` - Comprehensive setup guide
- `CHANGELOG.md` - All changes documented
- `README.md` - Project overview
- `backend/README.md` - Backend quick start
- `frontend/README.md` - Frontend quick start
- `frontend/fix-npm.md` - npm troubleshooting
- `scripts/README.md` - Cross-platform scripts guide

### ✅ Completed Tasks

- [x] Task 1: Project structure and core infrastructure
- [x] Task 2: Authentication and user management
- [x] Task 3.1: Kitchen database schema
- [x] Task 3.2: Kitchen API endpoints
- [x] Task 4: Checkpoint verification

### 🎨 UI/UX Enhancements (2025-12-21)

**Design System Implementation**
- Implemented complete Takia color palette with CSS variables
- Added dark mode support with warm, accessible colors
- Created smooth transitions (200ms ease-out) throughout
- Responsive design for mobile, tablet, and desktop
- Accessibility improvements (focus-visible, reduced-motion support)

**Components Created**
- `Header` - Sticky navigation with theme toggle
- `Hero` - Landing section with CTA buttons
- `AboutSection` - What is Takia explanation
- `PrinciplesSection` - 4 core principles with icons
- `Footer` - Site footer with links
- `ThemeToggle` - Light/dark mode switcher with localStorage persistence

**Color Palette (Light & Dark)**
- Light mode: Wheat background (#F5EFE6), Brown text (#2B1E16)
- Dark mode: Brown background (#2B1E16), Wheat text (#F5EFE6)
- Maintains warmth and accessibility in both modes
- Olive green (#6B7F5B) for primary actions
- Spice orange (#C97A44) for accents

**Typography**
- Inter for body text (clean, readable)
- Source Serif 4 for headings (warm, editorial)
- Proper font loading with Next.js font optimization

**Accessibility**
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus-visible outlines
- Reduced motion support for users with vestibular disorders
- Semantic HTML structure
- Color contrast meets WCAG AA standards

**Professional & Inclusive**
- Clean, modern design
- Works across all devices and screen sizes
- Respects user preferences (dark mode, reduced motion)
- Fast loading with optimized fonts
- Smooth, calm transitions (never flashy)

### ✨ Animations & Interactivity (2025-12-21)

**Framer Motion Integration**
- Added framer-motion v11.0.0 for smooth, performant animations
- All animations respect `prefers-reduced-motion` accessibility setting
- Entrance animations with stagger effects for natural flow
- Hover and tap animations for interactive feedback

**Hero Section**
- Floating food emojis in background (🍲 🤝 ♻️) with infinite loop animations
- Staggered text entrance (title → description → buttons)
- Button hover effects with lift and glow
- Smooth scale animations on interaction

**About Section**
- Scroll-triggered fade-in animations using `whileInView`
- List items stagger in sequentially
- Subtle hover effects on content

**Principles Section**
- Card stagger animation on page load
- Emoji icons bounce on hover (💚 🛡️ 🤝 ♻️)
- Lift effect on card hover with shadow
- Smooth transitions between states

**Header**
- Link underline animation on hover
- Logo hover scale effect
- Smooth navigation transitions

**Footer**
- Slide-up entrance animation
- Link hover effects with color transition
- Updated tagline: "People feeding people. One plate at a time. 🍽️💚"

**Theme Toggle**
- Icon rotation animation when switching modes
- Emoji icons (☀️ light mode, 🌙 dark mode)
- Smooth color transitions throughout app

**Strategic Emoji Usage**
- 🍲 Food/meals
- 🤝 Community/connection
- ♻️ Sustainability/waste reduction
- 💚 Care/heart of mission
- 🌍 Global/local impact
- ✨ Action/getting started
- 🛡️ Safety/protection
- 📖 Learning/documentation
- 🍽️ Feeding people

### 🍲 Enhanced Animations & Chuma Introduction (2025-12-21)

**More Floating Food Emojis**
- Expanded floating food variety (🍲 🥘 🍛 🥗 🍜 🥙 🫓 🍚 🥟 🍝)
- Represents diverse cuisines and "chuma" (food in Sudanese slang)
- 10+ floating emojis in Hero background with varied timing
- Additional floating emojis in Chuma section background
- All animations respect reduced-motion preferences

**Hero Title Enhancements**
- Removed emojis from title for cleaner look
- Added steam/aroma effect with rising sparkles (✨)
- Wavy upward motion simulating cooking steam
- Warm glow effect on title text (pulsing orange shadow)
- "Cooking" animation - text fades in with subtle scale
- Creates sense of warmth and food preparation

**Documentation List Improvements**
- Replaced generic arrows with meaningful emojis
- "NOT" items: 🚫 (prohibition symbol)
- "IS" items: 🌍 🤝 🛡️ 💚 (representing each value)
- Better visual hierarchy and personality
- Maintains professional tone with warmth

**New Chuma Section**
- Dedicated section introducing Chuma AI assistant
- Explains "Chuma means food" in Sudanese slang
- Three main functions with icons:
  - 📊 Predict Shortages
  - 🗺️ Smart Routing
  - 🥗 Nutrition Guidance
- Ethics section showing what Chuma MUST and MUST NEVER do
- Floating food emojis in background
- Scroll-triggered animations
- Card hover effects with lift and rotation
- Added to navigation menu
- Simple, calm language matching Chuma's personality
- Emphasizes "support, not boss" philosophy

**Animation Refinements**
- Smoother easing curves for natural motion
- Staggered entrance timing for better flow
- Hover effects on all interactive elements
- Scale and rotation animations on emoji icons
- Glow effects for emphasis without being flashy

### 🎯 UI Polish & Documentation Pages (2025-12-21)

**Card Interaction Improvements**
- Fixed hover glitch on Chuma section cards
- Added cursor-pointer for better UX feedback
- Enhanced hover effects with box-shadow
- Smoother easing (easeOut) for natural feel
- Cards now feel clickable and inviting

**Footer Documentation Links**
- Replaced generic arrows (→) with meaningful emojis:
  - 💚 Manifesto
  - 🚀 Pilot Guide
  - ⚙️ How It Works
- Better visual hierarchy and personality
- Links now point to actual pages

**New Documentation Pages**
- Created `/manifesto` page - Full manifesto with principles and beliefs
- Created `/pilot-guide` page - 10-step launch guide with daily flow
- Created `/how-it-works` page - Distribution strategy and operations
- All pages match main site design system
- Smooth animations and hover effects throughout
- Floating emoji animations for warmth
- Responsive layouts for all screen sizes
- Short and sweet content, easy to digest
- Each page has unique emoji hero animation

**Page Features**
- Consistent Header and Footer across all pages
- Card-based layouts with hover effects
- Color-coded sections for emphasis
- Step-by-step guides with visual indicators
- Emoji icons for better scannability
- Smooth scroll animations
- Mobile-responsive design

### 🎮 Retro-Care Aesthetic Overhaul (2025-12-21)

**Design Philosophy: "Handmade with care in a digital world"**
- Vintage warmth meets early internet charm
- Community cookbook vibes
- Retro but not kitsch, warm but not corporate
- Like finding a hand-typed recipe card

**Critical UX Fixes**
- Fixed card glitching with GPU acceleration (will-change: transform)
- Smoother easing curves: cubic-bezier(0.22, 1, 0.36, 1)
- Longer entrance animations (600-800ms) for deliberate feel
- Prevented hover during entrance to avoid glitches
- Added proper transition timing for all interactive elements

**Global Floating Food System**
- Created reusable FloatingFoods component
- 20+ culturally diverse food emojis (🍲 🥘 🍛 🥗 🍜 🥙 🫓 🍚 🥟 🍝 🫔 🍱 🥠 🌮 🍕 🥖 🫕 🥨 🍢 🧆)
- Cooking elements for Principles section (🔥 💨 ✨ 🌟 💫 ⭐)
- Three density levels: light (6), medium (10), heavy (15)
- Slow, gentle animations (6-9 seconds)
- Low opacity (20-25%) for subtle background effect
- Staggered delays for natural, organic feel

**Principles Section Enhancement**
- Removed dark background for lighter, warmer feel
- Added cooking-themed floating elements
- Improved card entrance animations
- Better hover effects with proper easing
- Ties cooking theme throughout the page

**Retro-Care Styling Details**
- Warm white card background (#FFFEF9) instead of pure white
- Subtle paper texture overlay on body and cards
- Brown-tinted shadows (never gray) for warmth
- Layered shadows for depth: 0 1px 3px, 0 4px 12px, 0 10px 30px
- 8px border radius (retro, not too modern)
- Slightly increased line-height (1.7) for spacious feel
- Letter-spacing on headings (0.01em) for "typed" feel

**Animation Refinements**
- Slower, more deliberate timing (retro game feel)
- Entrance: 600-800ms with stagger
- Hover: 300ms responsive
- Exit: 200ms quick
- Bounce easing for playfulness
- Slight overshoot then settle effect
- All cards lift 8px on hover (was 5px)
- Scale animations: 1.05 on hover, 0.98 on active

**Micro-interactions**
- Button press effect (scale 0.98)
- Cards settle after hover with bounce
- Emojis rotate on hover
- Link underline with typewriter effect
- Cursor changes with slight delay
- Visual "haptic" feedback

**Typography Enhancements**
- Increased line-height for readability
- Letter-spacing for vintage feel
- Warmer text shadows for depth
- Better hierarchy with spacing

**Color System Updates**
- Added warm shadow variables (--shadow-warm, --shadow-warm-md, --shadow-warm-lg)
- Warm white for cards (#FFFEF9)
- Brown-tinted shadows throughout
- Consistent warm color temperature

**Accessibility Maintained**
- All animations respect prefers-reduced-motion
- WCAG AA contrast standards
- Focus-visible outlines (olive green, 2px)
- Keyboard navigation support
- Semantic HTML structure
- ARIA labels where needed

**Visual Identity Documentation**
- Updated docs/visuals.md with complete retro-care aesthetic
- Documented floating food system
- Animation philosophy and timing
- Shadow system with warm tints
- Micro-interaction patterns
- Brand feeling: "handmade with love"

### 🎨 Polish & Refinements (2025-12-21)

**Emoji System Established**
- Primary identity: 🥣 (bowl) - trustworthy, inclusive, timeless
- Flavor accents: 🍞 🌾 🍲 (use sparingly in content)
- Documentation emojis: 📜 🚀 ⚙️ 🤖 🎨 🗄️ 📋 🏗️ ✅
- Updated all headers, footers, and docs with new system
- 📜 for Manifesto throughout (was 💚)

**UX Refinements**
- "Get Involved" instead of "Get Started" (more welcoming)
- "Chuma is support" pops more with larger text and subtle pulse
- Reduced background emoji opacity (20% → 15%) for subtlety
- Softer shadows with less contrast throughout
- Enhanced paper/grain texture in backgrounds

**Button Feel Enhancement**
- Buttons now feel "pressed" not "clicked"
- Active state: scale 0.97, y: 2px (press down effect)
- Added inset shadow on press for depth
- Hover: scale 1.03, y: -2px (lift up)
- Smoother transitions with proper easing

**Shadow System Refinement**
- Reduced shadow intensity across all components
- Cards: 0 1px 2px, 0 2px 4px (was 0 1px 3px, 0 4px 12px)
- Buttons: 0 2px 4px, 0 3px 6px (was 0 2px 4px, 0 4px 8px)
- All shadows remain warm brown-tinted
- Less contrast, more subtle depth

**Animation Softening**
- Reduced scale variations (1.08 instead of 1.1)
- Gentler rotation ranges
- Smoother easing throughout
- No ultra-sharp animations
- Everything feels more organic

**Texture Enhancement**
- Added SVG noise filter for paper grain
- Layered with linear gradient for subtle texture
- Opacity at 3% for barely-there feel
- Creates vintage printed paper effect

**Documentation Updates**
- All READMEs updated with emoji system
- docs/README.md with full emoji navigation
- Main README.md with section emojis
- docs/visuals.md with brand emoji guidelines
- Consistent emoji usage across all docs

### 🤝 Get Involved Pages (2025-12-21)

**Three New Pages Created**
- `/volunteer` - Volunteer opportunities and what to expect
- `/partner` - Partner with Takia (restaurants, suppliers, farms)
- `/build` - Build with Takia (developers, designers, testers)

**Content Highlights**
- Short and sweet, essentials only
- Inspired by pilot guide message templates
- Clear value propositions
- No fluff, just what matters
- Consistent design with other pages

**Volunteer Page 🙋**
- What you'll do (pickup, kitchen support, coordination)
- What we offer (safety, community, flexibility)
- "Show up with respect" messaging
- Coming soon: Sign up form

**Partner Page 🤝**
- Why partner (surplus → meals, no branding pressure)
- What partnering means (clear expectations)
- Who can partner (restaurants, suppliers, farms)
- How it works (4-step process)
- Coming soon: Partner application

**Build Page 🛠️**
- Tech stack overview (Next.js, FastAPI, ML)
- How to help (developers, designers, testers, writers)
- Our principles (dignity first, crisis ready, open source)
- Getting started guide
- Coming soon: GitHub repo link

**Footer Links Updated**
- All "Get Involved" links now point to actual pages
- Consistent emoji usage throughout
- Smooth navigation experience

### ✨ CTA & Card Refinements (2025-12-21)

**Call-to-Action Enhancement**
- CTAs no longer lonely at bottom of pages
- Wrapped in large, inviting green cards
- Green (olive) reserved for action cards only
- Better visual hierarchy and emphasis
- Centered content with max-width for readability

**Card Color Strategy**
- White cards: Default content
- Clay/secondary cards: Supporting info, lists
- Green (olive) cards: Action CTAs only
- Consistent, meaningful color usage
- No random green cards

**CTA Card Features**
- Large, centered design
- Clear heading + description + button
- White button on green background (high contrast)
- "Coming soon" text in muted white
- Hover scale effect for interactivity
- Feels substantial and important

**Em Dash Removal**
- Removed all em dashes (—) from codebase
- Replaced with periods or commas
- Cleaner, more direct writing
- Easier to read and scan
- Will avoid in future writing

**Examples:**
- "Frontend, backend, ML, mobile. We need builders..." (was "mobile—we")
- "Even in crisis and war zones." (was "resilient—even")
- "It's a systems failure." (was "inevitable—it's")

### 🔒 Legal Pages (2025-12-21)

**Terms of Service Page**
- Created `/terms` page with comprehensive terms
- Covers user responsibilities, kitchen operations, volunteer guidelines
- Privacy commitments and data handling
- Liability limitations and dispute resolution
- Emergency protocols and safety
- Short and clear language

**Privacy Policy Page**
- Created `/privacy` page with privacy commitments
- What data we collect and why
- How we protect recipient privacy
- Data retention and deletion policies
- User rights and control
- Contact information for privacy concerns

**Footer Updates**
- Added Terms (📋) and Privacy (🔒) links to Documentation section
- Consistent emoji usage throughout
- All legal pages accessible from footer

### 💌 Contact Section (2025-12-21)

**New Contact Section on Home Page**
- Warm, inviting contact section at bottom of home view
- Three contact methods: Email (📧), Community (💬), GitHub (🔧)
- Floating warm emojis (💌 🤗 🫶 💝 ✨ 🌟 💫 ⭐ 🎉 🎊)
- Quick links to Volunteer, Partner, and Build pages
- Changed GitHub emoji from 🐙 to 🔧 (wrench, clearer for tools/building)

**Header Navigation Update**
- Added Contact link to header navigation
- Fixed navigation to use proper routing (/#section)
- Responsive design optimized for all screen sizes
- Footer tagline updated: "People feeding people. One plate at a time. 🍽️💖"
- Changed from 💚 to 💖 (sparkling heart, more special)

**Footer Balance**
- Added Contact link (💌) to "Get Involved" section
- Alphabetically sorted all footer links
- Documentation: How It Works, Manifesto, Privacy, Terms
- Get Involved: Build, Contact, Partner, Volunteer
- Better visual symmetry and easier to scan

**Favicon**
- Added bowl emoji (🥣) as favicon
- Matches brand identity
- Uses SVG for crisp display at any size

### 🎮 Get Involved Hub & Auth Prep (2025-12-21)

**Get Involved Page**
- Created `/get-involved` hub page
- Three main cards: Volunteer, Partner, Build
- "Why Get Involved" section with 4 benefits
- Contact CTA at bottom
- Hero button now links to this page (was useless before)

**Sign In Page**
- Created `/sign-in` page with form UI
- Email and password fields
- Links to sign-up and forgot password (placeholders)
- Note that auth is coming soon
- Ready for backend auth implementation

**Header Updates**
- Removed "Principles" link (streamlined navigation)
- Added "Get Involved" and "Sign In" buttons after theme toggle
- Order: About → Chuma → Contact → Theme Toggle → Sign In → Get Involved
- Get Involved uses warm brown (primary CTA)
- Sign In uses secondary style (subtle)

**Hero Section**
- Removed glitchy floating stars animation above title
- "Get Involved" button now links to `/get-involved`
- "Learn More" button links to `/manifesto`
- Both buttons functional and purposeful

### 🎨 RetroButton Component (2025-12-21)

**New Reusable Button Component**
- Created `RetroButton.tsx` with advanced interactions
- Two variants: primary (brown) and secondary (bordered)
- Supports both links and buttons
- Full-width option for forms

**Three Cool Effects**
1. **Ripple Effect** - Click ripple expands from cursor position
2. **Subtle Rotation** - Primary buttons wiggle on hover (-1° to 1°)
3. **Color Shift** - Darkens on press (brightness 0.9)

**Spring Physics**
- Hover: lifts up (y: -2, scale: 1.03)
- Press: pushes down (y: 2, scale: 0.97)
- Spring animation (stiffness: 400, damping: 17)
- Feels like pressing physical buttons

**Applied Everywhere**
- Header buttons (Sign In, Get Involved)
- Hero buttons (Get Involved, Learn More)
- Contact section CTAs
- All page CTAs (Volunteer, Partner, Build, Sign In)
- Consistent interaction across entire site

**Accessibility**
- Works with keyboard navigation
- Respects reduced-motion preferences
- Proper focus states
- ARIA-friendly

### 🎯 Final Polish (2025-12-21)

**Theme Persistence Fix**
- Added inline script in layout.tsx to prevent flash
- Theme loads before React hydration
- Smooth experience across page navigations

**GitHub Integration**
- Added GitHub repo link to Build page and Contact section
- Repository: https://github.com/sakialabs/takia

**Content Cleanup**
- Removed pilot guide from public navigation (kept as internal doc)
- Updated all CTAs to use consistent brown buttons
- Removed all em dashes (—) from codebase
- Removed green card outlines (changed to subtle borders)

**Card & Button Unification**
- All CTA cards use clay background with subtle border
- All primary buttons use warm brown color
- Works beautifully in both light and dark modes
- Consistent retro-care aesthetic throughout

### 🛠️ Scripts

**Cross-platform scripts in `scripts/` folder:**
- `test_imports.py` - Verify all imports work (Windows/Mac/Linux)
- `setup_db.py` - Create database tables (Windows/Mac/Linux)
- `README.md` - Script documentation with platform-specific guidance

**Inclusive design:**
- Works on Windows, Mac, and Linux
- Clear error messages
- Step-by-step guidance
- No assumptions about setup

### 🚀 Next Steps

- Task 5: Food rescue and donation module
- Task 6: Pickup hub and distribution tokens
- Task 7: Checkpoint
- Task 8: Delivery exception module
- Continue through implementation roadmap

---

## Principles Maintained

✅ **Dignity First** - No shaming, no ranking, no exposure  
✅ **Privacy by Default** - Recipient names never stored  
✅ **Crisis Ready** - Offline-first design  
✅ **Community Led** - Local control, human override  
✅ **Waste Reduction** - Surplus prioritized

---

**Remember:** Code is secondary. Dignity is primary.
