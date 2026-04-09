# Airline Revenue Management System

## Product Definition Document

### Status
Draft v1

### Purpose of this document
This document captures the currently finalized product decisions for the airline revenue management system. It is intended to act as the foundational product artifact before detailed PRDs, workflows, and wireframes are created.

It covers:
- product purpose
- product principles
- user roles
- access model
- top-level sitemap
- governance model
- Home screen definition
- Workbench design intent
- Setup & Controls design intent

---

# 1. Product Overview

## 1.1 Product purpose
The airline revenue management system is a commercial decision platform for airline revenue teams. It is designed to help users monitor performance, identify exceptions, influence forecasts, evaluate optimization outcomes, apply business controls, and manage the configuration rules that govern the system.

The system must support both:
- daily operational decision-making
- system configuration and commercial governance

## 1.2 Core product goal
Help each user understand what matters quickly, act within the right level of authority, and make better revenue decisions across their portfolio, team, region, or the network.

## 1.3 Product scope
The product is intended to support airline commercial and revenue management teams through a single web application with role-based views and scoped permissions.

It is not intended to be only:
- a dashboard
- a reporting layer
- a model console
- a rule repository

It must combine all of those in one governed operating system.

---

# 2. Product Principles

## 2.1 Action-first
The product should help users identify what needs attention and move quickly into action.

## 2.2 Role-aware
The product should support a shared structure across roles, while changing the data, visibility, and actions available based on the user’s role.

## 2.3 Scope-aware
Users should only see and act within their allowed scope: own portfolio, team, region, network, or full system.

## 2.4 Human-in-the-loop
Forecasts and optimization should guide decisions, not replace commercial judgment. Users must be able to intervene in controlled ways.

## 2.5 Governed configuration
Business rules, thresholds, hierarchy, portfolio ownership, and system parameters must be configurable and auditable.

## 2.6 Portfolio-operational
The product should support working across many flights at once, not force a one-flight-at-a-time operating model.

---

# 3. User Roles

## 3.1 Analyst
### Role summary
Analysts manage assigned sectors or portfolios.

### Primary responsibilities
- monitor assigned portfolio performance
- review alerts and exceptions
- influence forecast based on seasonality or shifting demand
- review optimization outcomes
- adjust inventory or controls within allowed scope
- propose sector-level rules or guardrails if system behavior is not aligned with expectations

### Restrictions
- cannot change global rules
- cannot act outside owned scope
- cannot approve their own proposed rule changes

---

## 3.2 Manager
### Role summary
Managers oversee analysts and may also directly manage sectors or portfolios themselves.

### Primary responsibilities
- operate assigned portfolio if applicable
- monitor analysts under them
- review alerts across managed scope
- approve analyst-proposed rule changes
- adjust rules within managed scope
- review portfolio and team performance

### Restrictions
- cannot change system-wide global configuration unless explicitly granted broader rights

---

## 3.3 Region Manager
### Role summary
Region Managers oversee a region, such as Asia, and manage managers under them. They may or may not directly own some sectors.

### Primary responsibilities
- oversee region-wide commercial performance
- review managers and portfolios within region
- set or review region-level guardrails within authority
- compare markets and trends across region
- intervene in strategic regional issues

---

## 3.4 Upper Management
### Role summary
Upper Management requires a network-level view and strategic visibility.

### Primary responsibilities
- monitor network-wide performance
- review major business trends and risks
- compare regions and high-level portfolio performance
- use the system primarily for visibility and strategic oversight

### Restrictions
- mostly read-only
- no regular operational actions in core design

---

## 3.5 RM System Specialist
### Role summary
RM System Specialists are responsible for the end-to-end system setup and behavior of the web application.

### Primary responsibilities
- manage user-role mapping
- manage portfolio assignment
- manage hierarchy setup
- configure rules and thresholds
- manage forecast and optimization parameters
- troubleshoot app and logic behavior
- support business users
- manage integration and configuration issues

### Scope
- system-wide

---

# 4. Role Access Model

| Role | Home | Workbench | Alerts / Exceptions | Forecast | Market Intelligence | Reports | Setup & Controls |
|---|---|---|---|---|---|---|---|
| Analyst | Yes | Yes | Yes | Yes | Yes | Limited | Limited |
| Manager | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Region Manager | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Upper Management | Yes | Limited | Limited | Limited | Yes | Yes | Limited |
| RM System Specialist | Yes | Yes | Yes | Yes | Yes | Yes | Yes |

## 4.1 Access interpretation
- **Yes** = full functional access within allowed scope
- **Limited** = view-oriented or restricted edit access depending on module

## 4.2 Scope interpretation
- Analyst = own portfolio only
- Manager = own portfolio plus analysts under them
- Region Manager = region-wide
- Upper Management = network-wide visibility
- RM System Specialist = full system-wide scope

---

# 5. Top-Level Sitemap

The product uses the following top-level modules:

1. Home
2. Workbench
3. Alerts / Exceptions
4. Forecast
5. Market Intelligence
6. Reports
7. Setup & Controls

## 5.1 Navigation principles
- The left sidebar should contain these top-level modules.
- The top bar should be reserved for global utilities such as search, filters, saved views, notifications, and profile settings.
- The product should keep the same main structure across roles.
- Differences by role should primarily come from scope, content, available actions, and data visibility.

---

# 6. Module Definitions

## 6.1 Home
### Purpose
Landing page for overview, prioritization, and fast navigation into operational workflows.

### Core questions it answers
- What needs my attention right now?
- How is my scope performing?
- What changed since last review?
- Where should I go next?

### Design decision
The Home screen should keep the same overall layout across roles, but show different cards, KPIs, data scopes, and drill-downs depending on the user.

---

## 6.2 Workbench
### Purpose
Main operational decision screen for analysts and operational users.

### Core design requirement
The Workbench must support working across many flights at once.

### Required working level
The Workbench should support action and analysis at the level of:
- departure date
- flight number
- sector
- route

### Key design intent
This is not a single-flight-first experience. It should function as a portfolio operating surface.

---

## 6.3 Alerts / Exceptions
### Purpose
Prioritized action queue for exceptions that require commercial review or action.

### Typical exception types
- forecast shock
- spill risk
- spoilage risk
- sudden pickup deviation
- competitor fare move
- schedule or capacity change
- disruption-related issue
- other revenue-critical operational exceptions

---

## 6.4 Forecast
### Purpose
Monitor, understand, and influence forecast behavior.

### Key design intent
Forecasts should be machine-generated, human-steerable, and governed.

### User interaction principles
- users can review model outputs
- users can influence forecasts within their scope and permissions
- changes must be tracked and auditable
- downstream optimization impact should be visible

---

## 6.5 Market Intelligence
### Purpose
Provide external commercial context relevant to portfolio decisions.

### Included for current scope
- competitor fares
- competitor schedule changes
- competitor capacity changes
- market demand or event context

### Excluded for current scope
- internal commercial notes or annotations

---

## 6.6 Reports
### Purpose
Support both operational reporting and management reporting.

### Reporting layers
- day-to-day operational performance reporting
- manager and region-level review
- network-level executive summaries

---

## 6.7 Setup & Controls
### Purpose
Governance, configuration, ownership, rules, thresholds, and system behavior setup.

### Key design intent
This is not a pure admin page. It is the control layer of the product.

---

# 7. Governance Model

## 7.1 Rule ownership and approvals
### Analyst
- can propose rule or guardrail changes within owned sectors or portfolio
- cannot directly activate those rules

### Manager
- can approve analyst-proposed rule changes within managed scope
- approval should happen through an immediate in-app approval workflow

### RM System Specialist
- can configure broader system behavior, global thresholds, and system-wide controls

## 7.2 Rule lifecycle states
The system should support at least the following states for proposed rules:
- Draft / Proposed
- Approved / Active
- Rejected
- Expired
- Superseded

## 7.3 Approval workflow principle
Approval should be part of the application workflow, not an offline process.

---

# 8. Home Screen Definition

## 8.1 Home objective
Home is the landing page and prioritization surface of the application.

It should not replace detailed analysis screens. Instead, it should provide:
- immediate awareness of performance
- visibility into urgent issues
- fast entry points into the right working modules

## 8.2 Home layout model
All roles should use the same general layout framework.

### Recommended layout structure
1. Header area
2. KPI summary row
3. Priority / attention section
4. Performance snapshot section
5. Quick action / quick navigation section
6. Recent changes / monitoring section

## 8.3 Role-based Home behavior
The layout remains stable, but the cards and content differ by role.

### Analyst Home
Focus:
- owned portfolio KPIs
- urgent flights needing attention
- alerts requiring action
- forecast deviations
- quick links into Workbench and Forecast

### Manager Home
Focus:
- own portfolio if assigned
- team portfolio summary
- analyst-level performance roll-up
- pending approvals
- key alerts across managed scope

### Region Manager Home
Focus:
- region-wide KPIs
- manager or market breakdowns
- major alerts in region
- regional demand and performance trends

### Upper Management Home
Focus:
- network-wide KPIs
- strategic risks
- regional comparisons
- executive summary cards
- major commercial exceptions

### RM System Specialist Home
Focus:
- system health indicators
- rule and configuration issues
- model or optimization monitoring cues
- integration/configuration status
- outstanding support or system exceptions

## 8.4 Home design principles
- same layout across roles
- different cards and data by role
- scannable within seconds
- every major card should drill into an actionable module
- minimal clutter

---

# 9. Workbench Definition

## 9.1 Workbench objective
The Workbench is the main operational decision surface for portfolio management.

## 9.2 Core requirement
Users must be able to work across many flights at once.

## 9.3 Supported grain
The Workbench should allow users to operate across combinations of:
- departure date
- flight number
- sector
- route

## 9.4 Workbench purpose
It should allow users to:
- review performance across many departures
- compare forecast and actual behavior
- inspect optimization outputs
- adjust inventory or controls within scope
- move rapidly from detection to action

## 9.5 Design principle
The Workbench should be designed as a portfolio operating environment, not a single-flight drill-down page.

---

# 10. Setup & Controls Definition

## 10.1 Purpose
Setup & Controls governs how the system is structured and how it behaves.

## 10.2 Likely sub-sections
1. Portfolio Setup
2. Hierarchy & Roles
3. Business Rules
4. Forecast Settings
5. Optimization Settings
6. Alert Thresholds
7. Approval & Audit

## 10.3 Portfolio Setup
Used to assign routes, sectors, or portfolios to users.

## 10.4 Hierarchy & Roles
Used to define reporting structure and permissions.

## 10.5 Business Rules
Used to define commercial guardrails and operating limits.

## 10.6 Forecast Settings
Used to configure forecast-related parameters and behavior.

## 10.7 Optimization Settings
Used to define optimization boundaries and behavior.

## 10.8 Alert Thresholds
Used to control what triggers operational alerts.

## 10.9 Approval & Audit
Used to govern approvals and track change history.

---

# 11. Key Product Decisions Locked So Far

The following decisions are currently considered finalized:

1. The product will use 7 top-level modules.
2. The same navigation structure will be used across roles.
3. Home will use the same overall layout across roles, but different cards and data.
4. Upper Management is mostly read-only.
5. Analysts can propose rules for their owned sectors, but manager approval is required.
6. Manager approval should happen in-app through an immediate approval workflow.
7. Workbench must support working across many flights at once.
8. Workbench must operate at the level of departure date, flight number, sector, and route.
9. Market Intelligence includes competitor fares, competitor schedule/capacity changes, and demand/event context.
10. Market Intelligence does not currently include internal commercial notes.
11. Reports must support both operational and management reporting.
12. RM System Specialist is the correct role name for the system-wide configuration owner.

---

# 12. Open Questions

The following areas still require future definition in later documents:

1. Detailed Workbench layout and components
2. Forecast interaction model and adjustment mechanics
3. Exact rule builder behavior and approval screens
4. Alert prioritization logic and severity framework
5. Reporting taxonomy and role-based report catalog
6. Home card definitions for each role
7. Setup & Controls permissions in more detail
8. Integration behavior with PSS and downstream systems

---

# 13. Recommended Next Documents

After this document, the next product artifacts should be created in this order:

1. Home Screen PRD
2. Workbench PRD
3. Alerts / Exceptions PRD
4. Forecast PRD
5. Setup & Controls PRD
6. Role and permissions matrix
7. Core workflow document
8. Low-fidelity wireframes

---

# 14. Recommended Next Step

The next best step is to define the Home screen in detail, including:
- exact layout zones
- role-based cards
- KPI definitions
- drill-down actions
- interaction behavior

After that, Workbench should be defined next because it is the most critical operating screen in the product.

