# AliKhedr Coaching Platform

Modern football coaching platform built with React + Tailwind + Konva.

## Run

1. `npm install`
2. `npm run dev`

## Implemented

- Login + protected routes (in-memory auth, no persistence)
- Training library with search/filter/tags
- Drill details page with metadata + video
- Tactical board (add/drag players, cones, balls, arrows)
- Attack continuation step model
- Save/load tactical plans (localStorage)
- Dashboard for saved plans/sessions
- Session builder with timeline, reorder, duration totals

## Future-ready structure

- `src/services` wraps persistence so backend integration can replace localStorage later.
