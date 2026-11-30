
# KC Design System

**Designed with purpose. Built for consistency.**

An independent, AI-assisted design system exploring the intersection of human-centered design, accessibility, visual communication and front-end development.

[Explore the live design system](https://kcapuchino.github.io/web-development-showcase/design-system/)

## Overview

The KC Design System translates visual design decisions into reusable, documented interface patterns.

The system is designed to support:

- Consistent digital experiences
- Scalable component architecture
- Accessible interaction patterns
- Flexible theming
- Efficient design-to-development workflows
- Maintainable front-end code

## Design Principles

### Clarity over complexity

Interfaces should communicate purpose without unnecessary visual or cognitive friction.

### Consistency without rigidity

Shared foundations create consistency while allowing components to adapt to different contexts.

### Accessibility from the beginning

Accessibility considerations inform component structure, interaction, typography, color and motion.

### Design with intention

Every design decision should support usability, communication or a meaningful user need.

### Build for change

Design decisions should be centralized, documented and easy to evolve.

## System Architecture

The system uses three layers of design tokens.

| Layer | Purpose | Example |
|---|---|---|
| Primitive | Raw visual values | `--green-500` |
| Semantic | Purpose-driven design decisions | `--color-primary` |
| Component | Component-specific decisions | `--button-bg` |

Components reference semantic tokens rather than relying on hardcoded visual values.

This separation supports theme changes, customization and future expansion.

## Project Structure

```text
design-system/
├── index.html
├── tokens.css
├── tokens.json
├── components.css
└── README.md
```

| File | Responsibility |
|---|---|
| tokens.css | CSS design tokens and theme overrides |
| tokens.json | Machine-readable core design tokens |
| components.css | Reusable component styles |
| index.html | Documentation and interactive examples |
| README.md | Architecture, usage and governance |

## Foundations

- Primitive and semantic color palettes
- Typography and font hierarchy
- Four-pixel spacing scale
- Border radius
- Elevation and shadows
- Motion and transition timing
- Responsive layout utilities
- Light and dark themes

## Component Library

| Component | Supported patterns |
|---|---|
| Buttons | Primary, secondary, ghost, destructive, disabled |
| Cards | Default, elevated, interactive |
| Form controls | Inputs, selects, textareas, checkboxes, radios |
| Badges | Default, success, warning, error, information |
| Alerts | Success, warning, error, information |
| Accordions | Native HTML disclosure |
| Tabs | Keyboard navigation and panel management |
| Tables | Responsive data presentation |
| Metrics | Numeric values and supporting context |
| Progress | Determinate progress indicators |
| Loading | Spinners and skeleton states |
| Empty states | Guidance when content is unavailable |

## Getting Started

Import the design tokens before the component library.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
```

Create a primary button:

```html
<button class="kc-button">
  Primary action
</button>
```

Create a secondary button:

```html
<button class="kc-button kc-button--secondary">
  Secondary action
</button>
```

Create a content card:

```html
<article class="kc-card">
  <h3 class="kc-card__title">
    Card title
  </h3>
  <p class="kc-card__description">
    Supporting content.
  </p>
</article>
```

Interactive patterns such as tabs require JavaScript.
Reference the implementation in index.html.

## Naming Convention

The system uses a BEM-inspired naming convention with a KC namespace.

- Block: `.kc-card`
- Element: `.kc-card__title`
- Modifier: `.kc-card--elevated`

This approach improves readability and reduces naming conflicts.

## Theming

Themes are implemented through semantic CSS token overrides.

```html
<html lang="en" data-theme="dark">
```

Components inherit the active theme without requiring individual style changes.

## Interactive Token Playground

The documentation includes a live customization environment that demonstrates how shared design decisions affect connected components.

Available controls:

- Primary color
- Component corner radius
- Component spacing
- Token reset
- Generated CSS
- Clipboard export

The playground isolates customization from the surrounding documentation.

## Accessibility

The system incorporates:

- Semantic HTML
- Visible keyboard focus
- Accessible form labels
- Descriptive error messages
- Keyboard-operable tabs
- Native accordion interactions
- Reduced-motion preferences
- Text-based status indicators
- Accessible progress indicators

Accessibility is an ongoing responsibility.

Full WCAG conformance has not been independently verified. Components must be tested within their intended implementation contexts.

## Design System Governance

### Adding a component

Before introducing a new component:

1. Identify the user need.
2. Review existing components and patterns.
3. Determine whether an existing component can be extended.
4. Define anatomy, variants and interaction states.
5. Connect the component to existing design tokens.
6. Document usage and accessibility considerations.
7. Test across themes, screen sizes and input methods.

### Updating tokens

Token changes should be evaluated for their impact across all dependent components.

Avoid introducing isolated visual values when an existing token can support the intended purpose.

### Quality assurance

Review components for:

- Visual consistency
- Responsive behavior
- Keyboard accessibility
- Color contrast
- Screen reader behavior
- Reduced-motion preferences
- Maintainability

### Versioning

The project follows a proposed semantic versioning approach.

- Major: Breaking changes
- Minor: New components or features
- Patch: Bug fixes and documentation improvements

Current prototype version: 1.0.0

## Technology

- HTML5
- CSS custom properties
- Vanilla JavaScript
- JSON
- Git and GitHub
- GitHub Pages

## Roadmap

- [x] Primitive design tokens
- [x] Semantic design tokens
- [x] Component-level tokens
- [x] Reusable CSS component library
- [x] Light and dark themes
- [x] Interactive documentation
- [x] Live token playground
- [ ] Automated accessibility testing
- [ ] Complete JSON theme token coverage
- [ ] Automated token transformation
- [ ] Figma variable integration
- [ ] Component-level usage documentation
- [ ] Automated visual regression testing
- [ ] Astro component integration
- [ ] Expanded data visualization patterns
- [ ] Contribution and release workflows

## Development Approach

This project was developed as an independent,
AI-assisted technical exploration.

It demonstrates design system thinking,
component architecture, design token management
and front-end implementation.

It does not contain proprietary or employer-owned code.

## About

Created by Kimber Capuchino

Senior Digital Experience Designer

- [Professional portfolio](https://kimbercapuchino.com/)
- [Technical showcase](https://kcapuchino.github.io/web-development-showcase/)
- [GitHub](https://github.com/kcapuchino)
