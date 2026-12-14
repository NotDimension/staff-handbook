<img src="./docs/assets/banner.svg" width="100%" alt="Staff Handbook">

<p align="center"><a href="https://github.com/NotDimension/staff-handbook/actions/workflows/validate.yml"><img src="https://github.com/NotDimension/staff-handbook/actions/workflows/validate.yml/badge.svg" alt="Handbook validation"></a></p>

## Overview

A documentation portal for the MC SALES staff team. It centralises operational guidance that would otherwise be scattered across Discord channels. The site is a reference, not a replacement for the moderation bot or a live quota tracking system.

## Contents

| Section | Purpose |
| :--- | :--- |
| [Staff Rules](src/routes/rules.tsx) | Conduct standards every staff member follows. |
| [Quota](src/routes/quota.tsx) | Weekly activity expectations and how points work. |
| [Ticket Procedures](src/routes/tickets.tsx) | How to claim, handle, and close tickets. |
| [Punishment Guidelines](src/routes/punishments.tsx) | Warns, mutes, kicks, bans, strikes. |
| [Roles & Responsibilities](src/routes/roles.tsx) | From Helper to Head Admin. |
| [Commands](src/routes/commands.tsx) | Every staff and management command. |
| [Current Staff](src/routes/staff.tsx) | Who's running the team right now. |
| [FAQ](src/routes/faq.tsx) | Common staff questions answered. |

## Architecture

<img src="./docs/assets/architecture.svg" width="100%" alt="Shared section manifest powers global navigation and homepage cards">

The application uses TanStack Start file based routing and React components. A shared section manifest keeps the navigation and overview cards aligned, while the common layout handles presentation. The server entry supplies a generic HTML fallback for unexpected SSR failures.

## Getting started

Use Node.js 22 and Bun. Install dependencies from the committed lockfile:

```bash
git clone https://github.com/NotDimension/staff-handbook.git
cd staff-handbook
bun install --frozen-lockfile
bun run dev
```

## Validation

```bash
bun run test
bun run build
```

The tests check route coverage, unique navigation destinations and the server error recovery page. GitHub Actions installs the locked dependencies, executes the tests and builds the production application.

## Maintaining the handbook

Edit a route under `src/routes/` for policy or procedure changes. When adding or removing a section, update `src/lib/handbook-sections.ts` and the corresponding route together. The generated route tree should not be edited manually. Review policy changes with the relevant staff management team before deployment.

## Boundaries

The documentation describes staff procedures. Access control, moderation commands, activity tracking and enforcement belong to the connected community systems and are not implemented by this portal.

[NotDimension](https://notdimension.xyz)

No open source licence is currently specified. Contact the owner before redistributing code or handbook content.
