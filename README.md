# PhysicsX FE assessment 

For instructions how to start the web-app please go [here](./app.md) and the server [here](./server.md)

A React + TypeScript app that visualizes physics simulation data as an interactive heatmap grid.

---

## Features

- 10×10 heatmap grid with dynamic color scaling
- Switch between Temperature, Pressure, and Kelvin metrics
- Hover tooltips showing row, column, and cell value
- Play, Pause, and Reset controls to step through simulation iterations
- Smooth animation that steps through each simulation iteration automatically

---

## How it works

**Data fetching** calls the local API and retrieves all simulation steps upfront.

**Grid expansion** scales the API's smaller grid up to 10×10 so each cell fills a proportional area in the visualization — making patterns easier to spot.

**Color mapping** uses D3 to scale each cell's value between the dataset min and max and map it to a color. Low values render light, high values dark.

**Animation** steps through each simulation iteration on a timer. Hit Play to start, Pause to freeze on any frame, and Reset to jump back to step one. State is kept local to the visualization page — no global store needed for something this contained.

**`ResultsVisualization`** is the single source of truth for the current step, selected metric, and play/pause state. The `Grid` component just receives ready-to-render data.

---

## Tech Stack

- React, TypeScript, Vite
- React Router
- Recoil
- D3 Scale + D3 Scale Chromatic

---

## Getting Started

**1. Install dependencies**
```bash
npm install
```

**2. Start the API server** (in a terminal)
```bash
node server.js
```

**3. Start the dev server** (in a separate terminal)
```bash
npm run dev
```

**4. Open the visualization**
[http://localhost:5173/resultViz](http://localhost:5173/resultViz)

---

## Project Structure

```
src/
  components/
    Grid/             — Heatmap grid component
  pages/
    Welcome/          — Landing page
    ResultVisualization/ — Main visualization page
  utils/
    buildGridIterations.ts — Expands API data into 10×10 grids
    createColorScale.ts    — D3 color mapping
    formatting.ts
    lazyLoadHelper.tsx
  types/
    grid.ts
App.tsx
Root.tsx
```
