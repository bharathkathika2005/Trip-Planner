# Trip Planner AI ✈️🗺️

[![React](https://img.shields.io/badge/React-19-blue.svg?logo=react&logoColor=white)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-green.svg?logo=express&logoColor=white)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-3.6_Flash-orange.svg?logo=google-gemini&logoColor=white)](https://ai.google.dev/)

An elegant, production-grade AI-powered travel itinerary planner. This application turns natural language trip descriptions into interactive, beautiful, day-by-day travel schedules with real-time editing, stop reordering, day deletion, and AI-driven iterative refinement.

---

## 🏗️ System Architecture

The application uses a modern **decoupled architecture** with a secure server-side proxy pattern to protect API keys.

```mermaid
graph TD
    A[Client Browser: React UI] -->|1. Prompt / Edits / Abort Signal| B[Express Server Proxy]
    B -->|2. Secure API Key auth| C[Google Gemini API]
    C -->|3. Strict Structured JSON| B
    B -->|4. Validated JSON Response| A
    style B fill:#f9f,stroke:#333,stroke-width:2px
    style C fill:#bbf,stroke:#333,stroke-width:2px
```

1. **Frontend (React 19, Tailwind CSS v4, Motion)**: Captures user input, handles interactive schedule adjustments (reordering, editing, deleting), manages persistent state via `localStorage`, and coordinates network requests.
2. **Backend Proxy (Express + TSX)**: Secures client communication by hosting the Google Gemini SDK calls on the server side, keeping sensitive `GEMINI_API_KEY`s hidden from client browsers.
3. **LLM Engine (Google Gemini)**: Returns structured JSON itinerary details directly matching the app's TypeScript schema interfaces.

---

## ✨ Key Features & User Experience

- **⚡ Instant Itinerary Generation**: Enter destinations, duration, and style preferences to generate a complete travel plan in seconds.
- **🎨 Premium Responsive UI**: A fluid layout utilizing Tailwind CSS, a persistent dark mode toggle, smooth animated transitions, and custom-styled event categories.
- **🔒 Backend Proxy Security**: Completely isolates the Gemini API client keys on the server, preventing client-side credentials exposure.
- **🔄 Interactive Itinerary Management**:
  - **Collapsible Day Cards**: Focus on one day's schedule or collapse all for a birds-eye overview.
  - **Stop Reordering**: Shift stops chronologically up or down within a day using intuitive control buttons.
  - **Inline Editing & Deletion**: Fine-tune stop titles, times, descriptions, and categories directly in the UI.
  - **Day Addition & Deletion**: Tailor the overall scope of the trip by appending or removing entire days.
- **💬 Iterative AI Refinement**: Request adjustments (e.g., *"Make Day 2 morning more active"* or *"Swap lunch for a vegetarian option"*) to incrementally improve the itinerary.
- **💾 Export & Persistence**: Autosaves the active trip state to `localStorage` and supports exporting itineraries to portable `.json` files.

---

## 🛠️ Resiliency & Error Handling

To deliver a high-quality user experience, the codebase implements strict stability mechanisms:

1. **Strict JSON Schema Validation (`src/utils/validation.ts`)**: 
   Ensures that every response returned by the Gemini API adheres to the expected TypeScript interface, adding smart defaults (e.g., `"TBD"` for times, `"other"` for categories) to missing attributes rather than crashing the interface.
2. **Race Condition Prevention**: 
   The `useTripGenerator` custom hook employs standard `AbortController` signals to immediately cancel in-flight HTTP requests if a user restarts their generation workflow or leaves the view.
3. **15-Second Request Timeout**: 
   Prevents indefinite loading hangs. If the proxy fails to respond within 15 seconds, the request aborts, and the user is prompted to retry with an elegant error state.

---

## 📁 Repository Structure

```text
trip-planner-ai/
├── src/
│   ├── components/       # Reusable UI widgets (Header, StopCard, DayCard, etc.)
│   ├── hooks/            # Custom hooks (useTripGenerator, useLocalStorage)
│   ├── utils/            # Validation helpers & types
│   ├── App.tsx           # Primary application layout and state manager
│   ├── index.css         # Tailwind global styles
│   └── main.tsx          # Application entrypoint
├── server.ts             # Express secure proxy server to Gemini API
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite build tool setup
├── .env.example          # Sample environment template
└── package.json          # Dependency and script manifests
```

---

## 🚀 Setup & Installation

### Prerequisites

Ensure you have **Node.js (v18+)** installed.

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/bharathkathika2005/Trip-Planner.git
cd Trip-Planner
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root of the project:

```env
# Google Gemini API Key
GEMINI_API_KEY="your-gemini-api-key-here"
```

### 3. Run in Development Mode

To start the Vite builder and Express proxy server simultaneously:

```bash
npm run dev
```

Visit the application at: **`http://localhost:3000`**

### 4. Build for Production

Compile both the React application assets and bundle the Express server into a standalone executable:

```bash
npm run build
npm start
```

---

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request if you have ideas for future enhancements.

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
