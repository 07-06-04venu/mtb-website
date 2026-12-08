## ADDED Requirements

### Requirement: Professional Video Player Component
A reusable VideoPlayer component SHALL be created with the following features:

#### Scenario: Basic video playback
- GIVEN a video source URL
- WHEN the component renders
- THEN it SHALL display a native HTML5 video player with custom controls
- AND support play/pause, volume, fullscreen, and progress scrubbing
- AND show a poster image before playback

#### Scenario: Responsive design
- GIVEN different viewport sizes
- WHEN the video player renders
- THEN it SHALL maintain aspect ratio (16:9 default)
- AND scale appropriately on mobile, tablet, and desktop

#### Scenario: Lazy loading
- GIVEN a video not in viewport
- WHEN the page loads
- THEN the video SHALL NOT preload (preload="none" or metadata only)
- AND load only when user interacts or scrolls into view

### Requirement: Video Integration on Pages

#### Scenario: Home page - Home Lift video
- GIVEN the home page hero or solutions section
- WHEN the page loads
- THEN "home lift.mp4" SHALL be displayed with a professional player

#### Scenario: Solutions page - Product videos
- GIVEN the solutions detail sections
- WHEN relevant product sections are viewed
- THEN corresponding videos SHALL be available:
  - "resdential.mp4" for home lifts
  - "commercial.mp4" for commercial lifts
  - "mrl.mp4" for MRL elevators

#### Scenario: Technology page - Technology showcase
- GIVEN the technology page
- WHEN the page loads
- THEN "mtl technology.mp4" SHALL be displayed

### Requirement: Professional Styling
- Video container SHALL have rounded corners and subtle shadow
- Custom controls SHALL match MTB Lifts brand (navy, orange)
- Loading state SHALL show a skeleton or spinner
- Error state SHALL display gracefully with fallback message