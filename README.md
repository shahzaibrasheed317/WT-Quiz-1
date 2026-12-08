# E-Book — Digital Reading Library

A clean, modern multi-page digital reading library website built with **React**, **Vite**, **React Router**, and **Tailwind CSS**.

## Features

- **Responsive Navigation & Layout**: Sticky navigation bar with active route highlighting, collapsible mobile menu, and a structured footer (`Navbar`, `Footer`, `Layout`).
- **Home Page (`/`)**: Hero showcase (*The Art of Reading*), browsable book categories (*Fiction*, *Self Growth*, *Technology*, *Travel*), featured books grid (*Atomic Habits*, *The Alchemist*, *The Hobbit*, *Deep Work*) with an interactive book preview modal, and library statistics.
- **About Page (`/about`)**: Story overview, key metrics, core principles (*Simplicity*, *Discovery*, *Quality*), mission & vision cards, and call-to-action.
- **Contact Page (`/contact`)**: Contact details, support hours, and an interactive message form integrated with Formspree with inline submission feedback.
- **Authentication Pages (`/signin`, `/signup`)**: Responsive Sign In and Create Account views with form validation (including password confirmation) and toast confirmation notifications.
- **404 Page (`*`)**: Custom fallback page for unknown routes with navigation back to Home.

## Tech Stack

- **Frontend**: [React 19](https://react.dev/) + [React Compiler](https://react.dev/learn/react-compiler)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Routing**: [React Router DOM 7](https://reactrouter.com/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Linting**: [ESLint 10](https://eslint.org/)

## Project Structure

```text
E-Book/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── favicon.svg
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── SignIn.jsx
│   │   │   └── SignUp.jsx
│   │   └── views/
│   │       ├── About/
│   │       │   ├── AboutCTA.jsx
│   │       │   ├── AboutHero.jsx
│   │       │   ├── AboutStory.jsx
│   │       │   ├── MissionVision.jsx
│   │       │   └── Principles.jsx
│   │       ├── Contact/
│   │       │   ├── ContactForm.jsx
│   │       │   ├── ContactHero.jsx
│   │       │   └── ContactInfo.jsx
│   │       ├── Home/
│   │       │   ├── Categories.jsx
│   │       │   ├── FeaturedBooks.jsx
│   │       │   ├── Hero.jsx
│   │       │   └── StatsBanner.jsx
│   │       ├── SignIn/
│   │       │   └── SignInForm.jsx
│   │       └── SignUp/
│   │           └── SignUpForm.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd E-Book
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

## Author

- **Muhammad Shahzaib Rasheed** — `mshahzaibrasheed43@gmail.com`
