# React Course Player

A video course player built with React and TypeScript. Browse lessons by module, watch YouTube videos, and keep track of completed lessons.

## Features

- Course content organized into collapsible modules and lessons.
- YouTube video playback with automatic navigation to the next lesson when a video ends.
- Lesson progress tracking, persisted through a local JSON Server API.
- A dark interface with a module-based course layout, styled with Tailwind CSS.
- Zustand state management for the active course, module, lesson, and watched status.

## Tech Stack

- React 18 and TypeScript
- Vite
- Zustand
- Axios
- React Player
- Tailwind CSS
- JSON Server

The project also includes a Redux Toolkit store and player slice as part of its state-management setup; the current player UI is wired to Zustand.

## Getting Started

### Prerequisites

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Start the local API

In a terminal, run:

```bash
npm run server
```

This starts JSON Server at `http://localhost:3000`, using the course data in `server.json`.

### Start the app

In a second terminal, run:

```bash
npm run dev
```
