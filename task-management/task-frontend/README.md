<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
## Task Management
## Setup / Run Instructions

- Install [Node.js](https://nodejs.org/) (includes npm)
- Optional: Git if cloning from a repository

### Steps to Run
1. Open terminal (Command Prompt) and navigate to the project folder.
2. Server will run at:
http://localhost:3000
3. Install Express

## Methods
| Method | Endpoint     | Description                                                                                           |
| ------ | ------------ | ----------------------------------------------------------------------------------------------------- |
| GET    | `/`          | Root route, returns a welcome message                                                                 |
| GET    | `/health`    | Returns server health and uptime                                                                      |
| GET    | `/tasks`     | Returns all tasks as JSON                                                                             |
| GET    | `/tasks/:id` | Returns a single task by ID. If ID is invalid (not a positive integer) → 400, if task not found → 404 |
| POST   | `/tasks`     | Creates a new task (title required) – fully working with validation & persistence                     |
| GET    | `/health`    | Shows process.uptime() – confirmed working                                                            |

All responses documented in:
- `tasks-response.json` → GET /tasks result
- `api-responses.txt`   → GET /task/3, /task/999, /task/abc results
>>>>>>> 6681066a7b072b9d2643f6221e177aa3e021f7f3
