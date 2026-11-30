
# API Integration Lab

A browser-based GitHub repository explorer demonstrating
REST API integration, asynchronous programming, modular
JavaScript architecture and dynamic data visualization.

[Live Demo](https://kcapuchino.github.io/web-development-showcase/api-integration/)

## Overview

This application retrieves public GitHub profile and
repository data, transforms API responses into meaningful
metrics and renders an interactive dashboard.

The project explores the relationship between external
data sources, application logic and user-facing interfaces
without relying on a front-end framework.

## Technical Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- GitHub REST API
- Fetch API
- AbortController
- GitHub Pages

## Core Features

- Live REST API integration
- Concurrent asynchronous requests
- Paginated repository retrieval
- Client-side response caching
- HTTP response monitoring
- API rate-limit handling
- Request cancellation
- Input validation
- Repository search, filtering and sorting
- Dynamic data aggregation
- Animated language distribution charts
- Raw JSON response inspection
- Clipboard integration
- Responsive interface design

## Application Architecture

The application separates presentation, business logic
and external API communication.

```text
api-integration/
├── index.html    # Semantic interface structure
├── styles.css    # Responsive presentation layer
├── api.js        # API service and data transformation
├── app.js        # Application state and DOM rendering
└── README.md     # Technical documentation
```

### API Service

The API service manages:

- Reusable HTTP request functions
- Custom API error classes
- Response caching using Map
- Repository pagination
- Rate-limit metadata
- Response timing
- Repository data aggregation

### Application Logic

The application layer manages:

- Centralized application state
- Concurrent requests using Promise.all()
- Request cancellation using AbortController
- Protection against outdated asynchronous responses
- Dynamic DOM construction
- Event-driven filtering and sorting
- Loading, error and empty states

### Presentation Layer

The interface uses:

- CSS custom properties
- Responsive CSS Grid and Flexbox
- Semantic HTML
- Accessible form controls
- Visible keyboard focus indicators
- Reduced-motion preferences
- ARIA live regions for status updates

## Data Flow

```text
User Input
    |
    v
Input Validation
    |
    v
Application Controller
    |
    v
API Service <----> Response Cache
    |
    v
GitHub REST API
    |
    v
JSON Response
    |
    v
Data Transformation
    |
    v
Dynamic Interface Rendering
```

## API Endpoints

### User Profile

GET /users/{username}

### Public Repositories

GET /users/{username}/repos

Public endpoints are accessed without authentication.
No API credentials are stored in the client.

## Performance Considerations

- Five-minute in-memory response caching
- Concurrent profile and repository requests
- DocumentFragment for batched DOM construction
- Cancellation of unnecessary requests
- Bounded repository pagination
- No external framework dependencies

## Security Considerations

- User input validation
- URL encoding
- Safe DOM rendering using textContent
- HTTPS and hostname validation for external URLs
- No exposed API keys
- Public data access only

## Accessibility

Accessibility considerations include semantic markup,
keyboard-operable controls, descriptive labels,
status announcements and reduced-motion support.

Full WCAG conformance has not been independently verified.

## Running Locally

Clone the repository:

```bash
git clone https://github.com/kcapuchino/web-development-showcase.git
cd web-development-showcase
```

Start a local development server:

```bash
python3 -m http.server 8000
```

Open:

http://localhost:8000/api-integration/

## Limitations

- Unauthenticated GitHub API rate limits apply.
- Private repositories are not accessible.
- Retrieval is limited to 1,000 public repositories.
- Cached responses expire after five minutes.
- Language distribution represents repository-level
  primary languages, not individual lines of code.
- Automated test coverage has not yet been implemented.

## Future Enhancements

- Automated unit and integration testing
- GitHub Actions quality assurance workflows
- Repository activity visualizations
- Comparative profile analysis
- Persistent caching
- TypeScript migration

## Development Approach

An independent, AI-assisted technical exploration
focused on API integration, maintainable architecture
and the intersection of design and engineering.

## Author

Kimber Capuchino

Senior Digital Experience Designer

- [Portfolio](https://kimbercapuchino.com/)
- [GitHub](https://github.com/kcapuchino)
- [Technical Showcase](https://kcapuchino.github.io/web-development-showcase/)
