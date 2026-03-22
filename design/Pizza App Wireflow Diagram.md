# Pizza App Wireflow Diagram

This wireflow shows all screens and navigation paths for the pizza app MVP, following the "start with the end in mind" philosophy.

## Complete User Flow Map

```mermaid
flowchart TD
    Start([App Launch]) --> Onboard1

    %% Onboarding Flow
    Onboard1[Onboarding Screen 1<br/>---<br/>Welcome Message<br/>'Start with the end in mind'<br/>Illustration<br/>CTA: Let's Go]
    Onboard2[Onboarding Screen 2<br/>---<br/>Skill Level Selection<br/>- Novice<br/>- Intermediate<br/>- Pro]
    Onboard3[Onboarding Screen 3<br/>---<br/>3 Recommended Pizzas<br/>Based on skill level<br/>CTA: Explore More]
    
    Onboard1 -->|Tap 'Let's Go'| Onboard2
    Onboard2 -->|Select skill level| Onboard3
    Onboard3 -->|Tap 'Explore More'| Gallery
    Onboard3 -.->|Skip| Gallery

    %% Gallery Screen
    Gallery[Gallery Screen<br/>---<br/>Header: Logo, Favorites, Settings<br/>Search bar<br/>Filters: All/Novice/Intermediate/Pro<br/>Grid of pizza cards<br/>Bottom Nav: Gallery/Calculator/Favorites]
    
    Gallery -->|Tap free pizza card| Detail
    Gallery -->|Tap locked pizza card| Paywall
    Gallery -->|Tap Calculator nav| CalcDirect
    Gallery -->|Tap Favorites nav| Favorites[Favorites Screen<br/>---<br/>Saved pizzas<br/>Empty state if none]
    Favorites -->|Tap pizza| Detail
    Favorites -->|Back| Gallery

    %% Pizza Detail Screen
    Detail[Pizza Detail Screen<br/>---<br/>Large hero image<br/>Name & description<br/>Skill level & occasion<br/>Toppings list<br/>Heart icon to favorite<br/>CTA: Make This Pizza]
    
    Detail -->|Back button| Gallery
    Detail -->|Tap heart| Detail
    Detail -->|Tap 'Make This Pizza'| Calc

    %% Calculator Screen - From Detail
    Calc[Calculator Screen<br/>---<br/>Context: 'Making: Pizza Name'<br/>Basic inputs:<br/>- Number of pizzas<br/>- Pizza size<br/>- When to eat<br/>Advanced toggle<br/>Results display<br/>CTAs: Plan My Time / Save Recipe]
    
    Calc -->|Back button| Detail
    Calc -->|Toggle Advanced| CalcAdv[Calculator - Advanced<br/>---<br/>All basic inputs +<br/>- Hydration %<br/>- Fermentation time<br/>- Yeast type<br/>- Room temperature]
    CalcAdv -->|Toggle Advanced| Calc
    Calc -->|Tap 'Plan My Time'| Planner
    CalcAdv -->|Tap 'Plan My Time'| Planner
    Calc -->|Tap 'Save Recipe'| Calc
    CalcAdv -->|Tap 'Save Recipe'| CalcAdv

    %% Calculator Screen - Direct Access
    CalcDirect[Calculator Screen<br/>---<br/>No context banner<br/>Blank slate for custom<br/>Same inputs as above<br/>CTAs: Plan My Time / Save Recipe]
    
    CalcDirect -->|Back button| Gallery
    CalcDirect -->|Toggle Advanced| CalcDirectAdv[Calculator - Advanced<br/>---<br/>Custom calculation<br/>with all advanced options]
    CalcDirectAdv -->|Toggle Advanced| CalcDirect
    CalcDirect -->|Tap 'Plan My Time'| PlannerDirect
    CalcDirectAdv -->|Tap 'Plan My Time'| PlannerDirect

    %% Planner Screen
    Planner[Planner Screen<br/>---<br/>Summary: Target time<br/>Timeline with steps:<br/>1. Start dough<br/>2. Knead<br/>3. First rise<br/>4. Ball dough<br/>5. Final rise<br/>6. Preheat<br/>7. Bake<br/>CTAs: Set Reminder / Save Plan]
    
    Planner -->|Back button| Calc
    Planner -->|Tap 'Set Reminder'| Planner
    Planner -->|Tap 'Save Plan'| Planner
    Planner -->|Tap 'Back to Gallery'| Gallery

    PlannerDirect[Planner Screen<br/>---<br/>Same as above<br/>but from direct calculator]
    
    PlannerDirect -->|Back button| CalcDirect
    PlannerDirect -->|Tap 'Back to Gallery'| Gallery

    %% Paywall Screen
    Paywall[Paywall Screen<br/>---<br/>Header: Unlock Premium<br/>Hero message<br/>Grid of locked premium pizzas<br/>Features list:<br/>- 15+ premium pizzas<br/>- All calculator features<br/>- Future updates<br/>- No ads<br/>Pricing: $3.99 one-time<br/>CTAs: Unlock Now / Restore]
    
    Paywall -->|Back button| Gallery
    Paywall -->|Tap 'Unlock Now'| Payment[Payment Flow<br/>---<br/>iOS In-App Purchase]
    Payment -->|Success| Gallery
    Payment -->|Cancel| Paywall
    Paywall -->|Tap 'Restore'| Paywall

    %% Styling
    classDef onboarding fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    classDef gallery fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef calculator fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    classDef paywall fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef system fill:#fce4ec,stroke:#c2185b,stroke-width:2px
    
    class Onboard1,Onboard2,Onboard3 onboarding
    class Gallery,Favorites gallery
    class Detail gallery
    class Calc,CalcAdv,CalcDirect,CalcDirectAdv calculator
    class Planner,PlannerDirect calculator
    class Paywall,Payment paywall
    class Start system
```

## Screen Inventory

| Screen Name | Purpose | Key Elements | Entry Points |
|-------------|---------|--------------|--------------|
| **Onboarding 1** | Welcome & introduce concept | Illustration, tagline, CTA | App launch (first time only) |
| **Onboarding 2** | Personalization | Skill level selection (3 options) | From Onboarding 1 |
| **Onboarding 3** | First impressions | 3 recommended pizzas | From Onboarding 2 |
| **Gallery** | Browse & discover pizzas | Search, filters, pizza grid, bottom nav | From onboarding, detail, planner, or app launch |
| **Pizza Detail** | View pizza inspiration | Hero image, toppings, CTA to calculator | From gallery or favorites |
| **Calculator (from detail)** | Calculate dough for selected pizza | Pre-filled inputs, basic/advanced toggle, results | From pizza detail |
| **Calculator (direct)** | Calculate custom dough | Blank inputs, basic/advanced toggle, results | From gallery bottom nav |
| **Planner** | View backward timeline | Step-by-step timeline, reminders | From calculator |
| **Favorites** | View saved pizzas | List of favorited pizzas | From gallery bottom nav |
| **Paywall** | Premium upsell | Locked pizza preview, features, pricing | From gallery (locked pizza tap) |

## Navigation Patterns

### Primary Flow (Gallery-First - Core Concept)
```
Gallery → Detail → Calculator → Planner → Gallery
```

### Alternative Flow (Direct Calculator)
```
Gallery → Calculator (direct) → Planner → Gallery
```

### Freemium Flow
```
Gallery → Paywall → Payment → Gallery (with unlocked pizzas)
```

### Onboarding Flow (First Launch Only)
```
Launch → Onboarding 1 → Onboarding 2 → Onboarding 3 → Gallery
```

## Interaction Notes for Dev Team

### Global Navigation
- **Bottom Nav** (persistent on Gallery, Calculator Direct, Favorites):
  - Gallery icon (home)
  - Calculator icon (direct access)
  - Favorites icon (heart)

### Back Button Behavior
- Always returns to previous screen in navigation stack
- Exception: From Planner, "Back to Gallery" button bypasses calculator

### State Management
- **User skill level**: Saved from onboarding, affects gallery sorting
- **Favorited pizzas**: Persisted locally, accessible from Favorites tab
- **Calculator state**: Pre-filled when coming from pizza detail, blank when direct access
- **Premium status**: Boolean flag, unlocks locked pizzas after purchase

### Progressive Disclosure
- **Calculator Advanced Options**: Hidden by default, revealed via toggle
- Maintains all basic inputs when toggled
- State persists during session

### Empty States
- **Favorites**: Show message "No favorites yet" with CTA to browse gallery
- **Search results**: Show "No pizzas found" with option to clear filters

### Error States
- **Payment failure**: Show error message, return to paywall
- **Network error**: Show retry option (for future API features)

## Technical Specifications

### Screen Sizes
- Mobile-first design (320px - 428px width)
- Tablet support (768px - 1024px width)
- Desktop optional for MVP

### Key Components
1. **Pizza Card**: Image, name, skill level badge, lock icon (if premium)
2. **Bottom Navigation**: 3 tabs with icons and labels
3. **Calculator Input Group**: Label, input/selector, helper text
4. **Timeline Step**: Number badge, time, title, description
5. **Paywall Feature Item**: Checkmark icon, title, description

### Data Requirements
- **Pizza Object**: id, name, description, skill_level, toppings[], image_url, is_premium, best_for
- **Dough Recipe**: pizza_id, style, hydration, fermentation_hours, yeast_type
- **User Preferences**: skill_level, favorited_pizza_ids[], premium_unlocked

## Design Tokens (Low-Fi)
- **Primary Action**: Dark border/background (e.g., black button)
- **Secondary Action**: Light border, transparent background
- **Locked State**: Blur + lock icon overlay
- **Skill Badges**: Emoji + text (🌱 Novice, 🍕 Intermediate, 👨‍🍳 Pro)

---

**Note**: This wireflow represents the MVP scope. Future features (community submissions, baking journal, social sharing) are intentionally excluded to maintain focus on the core "start with the end in mind" concept.
