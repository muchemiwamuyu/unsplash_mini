# GEMINI.md - Project Context

## Project Overview
**unsplash_mini** is a modern, high-performance Unsplash clone built with React 19, Vite 7, and Tailwind CSS 4. It provides a seamless experience for browsing and searching high-resolution photos via the Unsplash API.

### Key Technologies
- **Framework:** React 19
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4 (using CSS-native masonry with `columns-` and `@import`)
- **Routing:** React Router DOM 7
- **HTTP Client:** Axios with centralized API utility
- **Linting:** ESLint 9 (Flat Config)

## Project Structure
- `src/api/unsplash.js`: Centralized Axios instance and API methods for fetching editorial and search-based photos.
- `src/pages/Home.jsx`: The orchestrator component that manages the global `searchQuery` state and conditional rendering of the Hero section.
- `src/components/Header.jsx`: A sticky, responsive navigation bar with a functional search input and trending suggestions.
- `src/components/HeroComponent.jsx`: A landing page banner with a search bar, displayed only when no search is active.
- `src/components/PhotosGrid.jsx`: A responsive, masonry-style photo grid featuring:
  - Dynamic fetching based on search query or editorial defaults.
  - Hover states showing user attribution, download, and bookmark buttons.
  - Loading spinners and error handling with retry functionality.

## Development Workflow

### Installation
```bash
npm install
```

### Environment Setup
Create a `.env` file in the root directory:
```env
VITE_ACCESS_KEY=your_unsplash_access_key_here
```

### Available Scripts
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server with HMR. |
| `npm run build` | Builds the application for production. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs ESLint to check for code quality issues. |

## Conventions
- **State Management:** Uses "Lifted State" in `Home.jsx` to synchronize search results across components.
- **Styling:** Follows Tailwind CSS 4 utility-first approach. Uses `break-inside-avoid` for masonry integrity.
- **API Usage:** All Unsplash API calls should go through the `src/api/unsplash.js` utility.
- **Responsive Design:** Mobile-first approach with breakpoints for columns (`sm:columns-2`, `lg:columns-3`).
