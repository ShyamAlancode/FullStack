# Full Stack Learning Journey

Notes, practice exercises, and full-stack projects built during my Full Stack Development training (**9 projects total**).

---

## Learning Graph

```mermaid
flowchart LR
    A["1. HTML<br/>Tags, Tables, Forms"] --> B["2. CSS<br/>Layouts, Shared Styles"]
    B --> C["3. JavaScript<br/>Functions, JSON, Promises"]
    C --> D["4. React + Vite<br/>Hooks, Context, Router, APIs"]
    D --> E["5. Node.js & Express<br/>HTTP Server, REST Routes"]
    E --> F["6. Auth Backend<br/>MongoDB, JWT, bcryptjs"]
    F --> G["7. Full-Stack CRUD<br/>React + Express + MongoDB + Cloudinary"]
```

---

## What I Learnt & Projects

| # | Folder | Tech / Tools | Topics Covered |
|---|--------|--------------|----------------|
| 1 | `html/01-basic-elements` | HTML5, SVG | Headings, lists, links, images, tables, buttons |
| 2 | `html/02-my-website` | HTML5, Vanilla JS | Multi-page linking, `prompt()`, `alert()`, DOM `innerHTML` |
| 3 | `css/01-college-portal` | HTML5, CSS3 | Shared external stylesheet (`styles.css`), box model, table grid |
| 4 | `javascript/01-basics-and-json` | JavaScript (ES6+) | `var`/`let`/`const`, default params, callbacks, `JSON.stringify`/`parse`, deep copy |
| 5 | `javascript/02-functions-and-promises` | JavaScript (ES6+) | Arrow functions, callbacks, `Promise` (`.then`, `.catch`, `.finally`) |
| 6 | `react/react-project` | React 19, Vite 8, React Router | Components, props, `useState`, `useEffect`, `useContext`, REST APIs, form validation, CRUD |
| 7 | `nodejs` | Node.js, Express 5 | `http` module, Express routes (`/product`, `/product/:id`), JSON responses |
| 8 | `Auth/auth-backend` | Express 5, MongoDB, Mongoose, JWT | Password hashing (`bcryptjs`), JWT auth, HTTP cookies, protected middleware |
| 9 | `student_project` | React + Express 5 + MongoDB | Full-stack Student CRUD (`frontend` + `node-crud-demo`), `multer`, `cloudinary`, `helmet` |

---

## How to Run Each Project

1. **HTML Basic Elements**
   ```cmd
   start html\01-basic-elements\index.html
   ```
2. **My Website**
   ```cmd
   start html\02-my-website\index.html
   ```
3. **College Portal (CSS)**
   ```cmd
   start css\01-college-portal\college.html
   ```
4. **JS Basics & JSON**
   ```cmd
   node javascript\01-basics-and-json\script.js
   ```
5. **JS Functions & Promises**
   ```cmd
   node javascript\02-functions-and-promises\script.js
   ```
6. **React Learning Portal**
   ```cmd
   cd react\react-project && npm install && npm run dev
   ```
7. **Node.js & Express Server**
   ```cmd
   cd nodejs && npm install && node app.js
   ```
8. **Auth Backend (requires `.env` with MongoDB URI & JWT secret)**
   ```cmd
   cd Auth\auth-backend && npm install && node server.js
   ```
9. **Student CRUD Full-Stack App (requires `.env` in `node-crud-demo`)**
   ```cmd
   cd student_project\node-crud-demo && npm install && node src\server.js
   ```
   ```cmd
   cd student_project\frontend && npm install && npm run dev
   ```
