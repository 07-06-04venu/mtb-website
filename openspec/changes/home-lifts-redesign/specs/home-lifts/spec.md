## ADDED Requirements

### Requirement: Unified Home Lifts Category
The Solutions section SHALL display a single "Home Lifts" card that navigates to a dedicated page presenting both rope-driven and belt-driven technologies.

#### Scenario: Home Lifts card in Solutions preview
- GIVEN the home page Solutions preview
- WHEN viewing the solutions grid
- THEN there SHALL be exactly one card titled "Home Lifts" (no separate "Belt-Driven Home Lifts" card)
- AND the card SHALL navigate to `/solutions/home-lifts`

#### Scenario: Navigate to dedicated Home Lifts page
- GIVEN user clicks the Home Lifts card
- WHEN navigation occurs
- THEN the page at `/solutions/home-lifts` SHALL load
- AND display both Rope-Driven Home Lifts and Belt-Driven Home Lifts sections

### Requirement: Dedicated Home Lifts Page
The dedicated Home Lifts page SHALL showcase two distinct technologies with proper comparisons.

#### Scenario: Page structure
- GIVEN the `/solutions/home-lifts` page
- THEN it SHALL display heading "Home Lifts – Designed Around Your Home"
- AND subtitle about discovering two innovative residential elevator technologies
- AND two large sections: "Rope-Driven Home Lifts" and "Belt-Driven Home Lifts"
- AND a comparison table "Choose the Right Home Lift Technology"
- AND enquiry CTAs

#### Scenario: Rope-Driven Home Lifts section
- GIVEN the Rope-Driven section
- THEN heading SHALL be "Rope-Driven Home Lifts"
- AND tagline SHALL be "Smart Engineering. Minimal Space Requirements."
- AND description SHALL mention minimal pit requirements and reduced overhead requirements (model-dependent)
- AND advantages list SHALL include the specified items

#### Scenario: Belt-Driven Home Lifts section
- GIVEN the Belt-Driven section
- THEN heading SHALL be "Belt-Driven Home Lifts" 
- AND tagline SHALL be "More Cabin Space. Smarter Space Utilization."
- AND description SHALL emphasize space-efficient engineering and greater usable cabin space
- AND advantages list SHALL include the specified items

#### Scenario: Comparison table
- GIVEN the comparison section
- THEN table SHALL have columns Feature, Rope-Driven, Belt-Driven
- AND rows for Technology, Pit requirements, Overhead requirements, Space utilization, Cabin design as specified
- AND text SHALL note specifications are model-dependent where appropriate
