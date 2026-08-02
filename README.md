# CatalogIQ — AI SEO Catalog Optimizer

A full-stack Next.js application that helps e-commerce merchants optimize their product
catalog for search engines. It surfaces SEO health across a catalog and generates SEO
titles, meta descriptions, keywords, and Open Graph content for each product.

Built with Next.js (App Router), React, TypeScript, Recharts, Next.js API routes, and
Tailwind CSS.

## Overview

The app audits a product catalog and, per product, generates optimized SEO content.
The SEO generation runs server-side behind a clean interface, so the rule-based engine
can be swapped for a language model without changing the frontend.

## Features

- Dashboard with catalog-wide SEO KPIs
- Recharts visualization of SEO score by product
- Searchable, sortable product table with status badges
- Per-product optimization panel that generates SEO title, meta description, keywords,
  and Open Graph content
- Typed Next.js API routes serving catalog data and running the SEO engine

## Architecture

```
Browser (client components)              Server (Next.js backend)
- page.tsx (dashboard)      -- fetch --> /api/products  -> mockData
  - KpiCards                             /api/optimize   -> seoEngine
  - ScoreChart (Recharts)
  - ProductTable
  - OptimizeDrawer          -- fetch --> /api/optimize (POST)
```

- Components marked `"use client"` run in the browser; API routes run on the server.
- Shared TypeScript types define the data shapes once and are imported everywhere.
- `page.tsx` owns data and selection state and passes typed props to presentational
  child components.

## Setup

This repository contains the source files. Scaffold a Next.js project and add them:

```bash
npx create-next-app@latest catalogiq   # TypeScript, Tailwind, App Router, src/ dir
cd catalogiq
npm install recharts
# copy the src/ files from this repo into your project, then:
npm run dev
```

Open http://localhost:3000.

## Tech stack

Next.js (App Router), React, TypeScript, Recharts, Tailwind CSS, Next.js API routes.

## Possible extensions

- Replace the rule-based SEO engine with a language-model call.
- Back the catalog with PostgreSQL instead of mock data.
- Add tests for the SEO scoring and generation logic.
- Persist optimized results and update product status.

## License

MIT
