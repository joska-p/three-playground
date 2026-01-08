# React Three Fiber Playground

This project is a personal playground for experimenting with [React Three Fiber](https://github.com/pmndrs/react-three-fiber), [Three.js](https://threejs.org/), and their ecosystem in a modern web environment.

It is bootstrapped with Vite, React, and TypeScript, providing a fast and efficient development experience.

## Features & Technologies

- **Framework**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **3D Rendering**: [React Three Fiber](https://github.com/pmndrs/react-three-fiber) & [Three.js](https://threejs.org/)
- **Helpers & Abstractions**: [@react-three/drei](https://github.com/pmndrs/drei)
- **GUI Controls**: [Leva](https://github.com/pmndrs/leva) for easy-to-use, interactive controls.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
- **Linting**: [ESLint](https://eslint.org/) configured for the project.

## Getting Started

To get the project up and running on your local machine, follow these simple steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1.  Clone the repository (or download the source code).
2.  Navigate to the project directory and install the required dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`) to see the application live.

## Available Scripts

This project includes the following scripts defined in `package.json`:

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles and bundles the application for production into the `dist/` directory.
- `npm run lint`: Lints the source code using ESLint to check for code quality and errors.
- `npm run preview`: Serves the production build locally to preview the final application.

## Project Structure

The core logic of the application is located in the `src/` directory.

- `src/main.tsx`: The main entry point of the application.
- `src/App.tsx`: The root React component, where the main layout and R3F `Canvas` are set up.
- `src/components/Scene.tsx`: The primary scene component where you can add and manipulate 3D objects, lights, and cameras. This is the main file for experimentation.
- `src/components/lighting/`: Reusable components for different types of lights (e.g., Ambient, Directional).
- `src/lib/`: Contains utility functions and helpers, such as those for geometry and materials.
