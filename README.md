# React Course Player

A video course player built with React and TypeScript. Browse lessons by module, watch YouTube videos, and keep track of completed lessons.

## Features

- Course content organized into collapsible modules and lessons.
- YouTube video playback with automatic navigation to the next lesson when a video ends.
- Click a lesson's status icon to mark it as watched; click it again to mark it as unwatched. The icon changes to reflect its status.
- The currently selected lesson is highlighted, and its title appears in bold in the lesson list.
- Lesson progress is persisted through a local JSON Server API.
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

Open the local URL printed by Vite in your browser. The app expects the API to be available at `http://localhost:3000`.

## Using the Player

- Expand a module to browse its lessons.
- Select a lesson to play its YouTube video.
- Use the lesson status icon to mark a lesson as watched or toggle it back to unwatched.
- The active lesson is shown in bold in the lesson list.
- When a video ends, the player automatically advances to the next lesson.


https://github.com/user-attachments/assets/e7a833b1-735a-403c-9ad1-b6f069049ec1
