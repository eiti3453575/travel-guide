# Travel Guide

A React app for browsing travel sites: a searchable list, a details page for each site, and a random site picker. The interface is in Hebrew.

## Tech stack

React 19, React Router, Material UI, Vite.

## Features

- Site list loaded from a REST API
- Search by name, stored in the URL so results can be shared
- Details page for each site
- Random site button
- Loading, error, empty and "not found" states
- Requests are cancelled when leaving a page

## Getting started

```bash
git clone https://github.com/eiti3453575/travel-guide.git
cd travel-guide
npm install
npm run dev
```

The data comes from an external API provided for the course.

## Project structure

```
src/
  api/      API requests
  layout/   shared page layout and navigation
  pages/    home, site list, site details, not found
```

## Authors

Built as a joint study project by Eiti Lustig and Mimi Goldberg.
