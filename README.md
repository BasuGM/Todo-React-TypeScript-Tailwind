<!-- Project screenshot shown at the top of the README -->
![Todo App](/TodoApp.png)

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## What this project wants to achieve

This repository is a small, opinionated starter for a TODO application built with React + TypeScript (Vite-friendly). The primary goals are:

- Provide a minimal, easy-to-understand frontend implementation of a TODO app that can be used for learning and quick prototypes.
- Demonstrate clean React component structure and TypeScript typings (e.g., lightweight components like TodoInput).
- Be easily extensible to integrate with a backend (MERN stack or any REST/GraphQL API) or local persistence (localStorage).

Key user-facing features to implement or extend:
- Add new tasks with simple validation (trim empty input).
- List tasks and support common operations: complete/undo, edit, and delete.
- Simple filtering (all/active/completed) and task counts.
- Responsive UI with minimal styling (Tailwind-ready classes are included in components).

Developer-focused goals:
- Keep components small and focused to make them easy to test and modify.
- Use TypeScript for safer refactors and clearer component contracts.
- Provide a clear starting point for integrating authentication, backend syncing, and persistence.

Planned or recommended extensions:
- Persist tasks to a backend API (MongoDB + Express + Node) or to localStorage for an offline-capable demo.
- Add task editing and due-dates, with optional reminders/notifications.
- Add tests (unit for components, integration for flows) and linting/CI rules.
- Introduce state management (context or lightweight store) if app complexity increases.
