# SEO & Social Sharing Metadata

## Overview

A practical example of implementing search engine metadata,
Open Graph tags, and social sharing previews for an Astro website.

## The Problem

Without properly configured metadata, shared website links
can display cropped logos, missing images, or inconsistent
titles and descriptions.

## The Solution

- Dedicated 1200 × 630 social sharing image
- Absolute image URLs
- Open Graph metadata
- Twitter/X card configuration
- Descriptive image alternative text
- Search-friendly page titles and descriptions

## Troubleshooting

During implementation, social previews displayed the
incorrect image because the metadata referenced an invalid
image path.

Correcting the path to match the deployed public assets
resolved the missing image URL. Previously cached previews
may still require refreshing.

## Technologies

HTML, Astro, Open Graph, Netlify

## Live Implementation

[View my professional portfolio](https://kimbercapuchino.com/)

## Development Approach

Implemented and refined through AI-assisted development,
manual troubleshooting, and browser testing.