# visual-design-foundation Specification

## Purpose
Establish Family App's shared accessible visual language, role-aware shell, interaction feedback, and incremental design-review contracts for current and future application surfaces.

## Requirements

### Requirement: Mature Nature-Inspired Visual Language

Family App SHALL use one light-only, nature-inspired visual language built from deep forest anchors, profile-derived tonal personal surfaces, warm readable form/settings surfaces, and stable semantic state colors.

#### Scenario: Authored visual tokens and excluded treatments

- **WHEN** a Family App surface or its shared visual tokens are implemented
- **THEN** The visual language SHALL define centralized authored tokens for color, typography, spacing, shape, elevation, iconography, focus, disabled, status, and motion states plus accessible tonal families for every canonical profile color.
- **AND** Framework utilities SHALL resolve through those authored tokens rather than making a stock framework palette the product language.
- **AND** It SHALL feel appropriate to adolescents and adults and SHALL NOT introduce mascots, animals, illustrated task objects, emoji decoration, points, streaks, rewards, rare/jackpot outcomes, sound, or vibration.

#### Scenario: Dense family surface uses the shared language
- **WHEN** a family-management or feature surface presents primary actions with supporting metadata
- **THEN** the primary task remains visually clear, secondary information uses a predictable lower-emphasis hierarchy, and the screen uses shared semantic tokens rather than a feature-specific theme

#### Scenario: Visual styling communicates state
- **WHEN** color, weight, elevation, or motion reinforces identity, status, selection, success, warning, or error
- **THEN** visible text or semantics communicates the same meaning and the actual combination meets the applicable WCAG 2.2 AA requirement

#### Scenario: Member changes profile color
- **WHEN** a member selects another canonical profile color
- **THEN** their personal header and feature canvas use the corresponding contrast-checked tonal family while actions, warnings, errors, lifecycle states, and accessible identity text retain their established meaning

#### Scenario: Header artwork is considered
- **WHEN** a design iteration proposes nature artwork beyond the default profile-to-forest gradient
- **THEN** the artwork is static, supplementary, visually reviewed at production quality, and omitted when it would read as generic clip art, childish identity imagery, or essential content

### Requirement: System-Compatible Typography and Components

Family App SHALL use a system-first sans-serif font stack that remains legible and structurally consistent across supported laptop, iPhone, and iPad browsers without requiring a remote font.

#### Scenario: Responsive shared component geometry

- **WHEN** shared components or active feature lists are rendered
- **THEN** Shared components SHALL use generous touch targets, restrained rounded geometry/elevation for genuinely bounded controls and surfaces, consistent outline icons, and responsive content hierarchy without clipping long family or feature content.
- **AND** Active feature lists SHALL present full-bleed continuous rows rather than a stack of individually floating cards.

#### Scenario: Preferred font is unavailable
- **WHEN** a device renders Family App using a fallback system font
- **THEN** headings, labels, controls, metadata, and feature rows retain their intended hierarchy without overlap or truncation of essential content

### Requirement: Role-Prioritized Application Shell

The signed-in application shell SHALL use canonical `/home` as the child landing destination.

#### Scenario: Capability-aware shell destinations and actions

- **WHEN** the signed-in shell is rendered before or after feature delivery at any supported viewport
- **THEN** Until the feature capability is delivered, `/home` SHALL identify itself as work in progress and SHALL NOT fabricate data, controls, loading states, or availability.
- **AND** Responsive composition SHALL NOT change authorization or hide the only path to an available primary action.

#### Scenario: Child enters the application
- **WHEN** an active child session resolves successfully
- **THEN** the application routes to `/home` and shows a work-in-progress page.

### Requirement: Accessible Local Sign-Out
The child feature landing surface SHALL expose a named, keyboard-accessible Sign out button. Sign-out SHALL clear local credentials and private presentation state and replace the route with sign-in even if SDK cleanup fails.

#### Scenario: Child signs out
- **WHEN** a signed-in child activates Sign out from `/home`
- **THEN** sign-in is shown, local credentials and profile/membership presentation are cleared, and Back or reload cannot restore a private page without authentication

### Requirement: Stable Authenticated Navigation
A page SHALL consume session, membership, and profile prerequisites already resolved by its current route guard without repeating a full-page session-restoration state. Every navigation SHALL retain current authorization checks. Guard results SHALL be handed off only in memory and cleared on sign-out or a new navigation.

#### Scenario: Child moves between Home and profile
- **WHEN** a child navigates from `/home` to `/profile` and returns using Back
- **THEN** the destination heading receives focus without a repeated session-restoration screen, and each navigation still checks current membership and profile

### Requirement: Incremental Design Review

Every change that introduces or materially alters a user-facing surface SHALL include a quick standalone HTML reference presented for human review before final implementation and retained as a decision reference.

#### Scenario: Reference exploration and direct application acceptance

- **WHEN** a change introduces or materially alters a user-facing surface
- **THEN** Exploration SHALL cover the primary compact state, materially different responsive compositions, realistic metadata, and applicable loading, empty, error, success, disabled, conflict, and destructive states.
- **AND** After implementation, review SHALL use the real application with documented UX journeys and SHALL include real implementation screenshots, keyboard/focus behavior, contrast, reduced motion, 320-pixel reflow, and 200-percent zoom.
- **AND** A second post-implementation mockup SHALL NOT be required.

#### Scenario: Feature introduces a new screen
- **WHEN** a change adds a family or application screen
- **THEN** its retained HTML reference and design record identify accepted hierarchy and component behavior before implementation, and its verification supplies direct-app UX journeys plus responsive visual and accessibility evidence before completion
