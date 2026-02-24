# My Dutch Teacher 🇳🇱

A web application for learning Dutch vocabulary through interactive flashcards and quizzes.

## Project Structure

This is a monorepo containing:

```
my-dutch-teacher/
├── apps/
│   ├── api/              # NestJS backend API
│   └── web-client/       # Angular frontend
├── libs/
│   └── shared/           # Shared TypeScript types and utilities
├── package.json          # Root workspace configuration
└── tsconfig.json         # Root TypeScript configuration
```

## Tech Stack

- **Backend:** NestJS with TypeScript
- **Frontend:** Angular 17+ with standalone components
- **Shared:** TypeScript types and interfaces

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. Install all dependencies from the root:

```bash
npm install
```

### Running the Application

1. **Build the shared library first:**

```bash
npm run build:shared
```

2. **Start the API server:**

```bash
npm run start:api
```

The API will be available at `http://localhost:3000`

3. **Start the web client (in a new terminal):**

```bash
npm run start:web
```

The web app will be available at `http://localhost:4200`

## Features

### Flashcards
- Browse Dutch vocabulary words with English translations
- Filter by category (greetings, colors, food, etc.)
- Click to flip cards and reveal translations
- Example sentences for context

### Quiz Mode
- Test your knowledge with randomized quizzes
- Multiple choice questions
- Instant feedback on answers
- Score tracking and results breakdown

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flashcards` | Get all flashcards (with pagination) |
| GET | `/api/flashcards/:id` | Get a specific flashcard |
| POST | `/api/flashcards` | Create a new flashcard |
| PUT | `/api/flashcards/:id` | Update a flashcard |
| DELETE | `/api/flashcards/:id` | Delete a flashcard |
| GET | `/api/flashcards/random/quiz` | Get random flashcards for quiz |

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run start:api` | Start the NestJS API server |
| `npm run start:web` | Start the Angular dev server |
| `npm run build:shared` | Build the shared library |
| `npm run build:api` | Build the API for production |
| `npm run build:web` | Build the web client for production |
| `npm run build:all` | Build everything |

## License

MIT
