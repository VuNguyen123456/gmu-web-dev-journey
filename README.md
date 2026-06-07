# SWE 642 — GMU Web Development Journey

Coursework from **SWE 642 (Web App Dev)** at George Mason University. One project rebuilt four times as the course introduced new technologies — from static HTML to full-stack SPAs.

> **Note:** These are learning exercises from class, not production apps.

## The progression

| Assignment | Folder | Stack | What you learn |
|------------|--------|-------|----------------|
| HW1 | [`hw1-static-site`](hw1-static-site) | HTML, CSS, W3.CSS | Static pages, GMU-themed layout, AWS S3 + EC2 deployment |
| HW2 | [`hw2-bootstrap-js`](hw2-bootstrap-js) | Bootstrap 5, vanilla JS, Axios | Form validation, cookies, AJAX zip lookup |
| HW3 | [`hw3-angular-spring`](hw3-angular-spring) | Angular 17 + Spring Boot | SPA routing, reactive forms, REST CRUD |
| HW4 | [`hw4-vue-fastapi`](hw4-vue-fastapi) | Vue 3 + FastAPI | Same SPA rebuilt with a different front/back stack |

Each homework covers the same domain — a **GMU Computer Science Department site** with a **student interest survey** — so you can compare how the same features are implemented across stacks.

---

## HW1 — Static site

**Stack:** HTML5, CSS3, W3.CSS, Font Awesome

**Pages:** Home, CS Department page, survey form (HTML5 validation only)

```bash
cd hw1-static-site
python -m http.server 8000
```

Originally deployed to AWS S3 (static hosting) and EC2 (Apache). See [`README.txt`](hw1-static-site/README.txt) in that folder for deployment notes.

---

## HW2 — Bootstrap & JavaScript

**Stack:** Bootstrap 5, vanilla JavaScript, Axios

**Adds on top of HW1:**
- Bootstrap navbar and responsive grid
- Client-side validation (regex, checkboxes, email, radio)
- Cookie-based personalized greeting
- Zip → city/state lookup via `zipcodes.json`

```bash
cd hw2-bootstrap-js
python -m http.server 8000
# Open http://localhost:8000/survey.html
```

---

## HW3 — Angular + Spring Boot

**Stack:** Angular 17, TypeScript, Spring Boot 3, Java 17, JPA

**Features:** Home, `/survey`, `/survey/edit/:id`, `/student-list` — full REST CRUD at `http://localhost:8081/api/surveys`

```bash
# Terminal 1 — backend
cd hw3-angular-spring/backend
./mvnw spring-boot:run

# Terminal 2 — frontend
cd hw3-angular-spring
npm install && ng serve
# → http://localhost:4200
```

Start the backend before using create/edit/list in the UI.

---

## HW4 — Vue 3 + FastAPI

**Stack:** Vue 3, Vue Router, JavaScript, FastAPI, SQLModel

Same survey app as HW3, rebuilt to compare frameworks. See [`vue-vs-angular-comparison.txt`](hw4-vue-fastapi/vue-vs-angular-comparison.txt) for Angular vs Vue notes.

```bash
# Terminal 1 — backend
cd hw4-vue-fastapi
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8081

# Terminal 2 — frontend
npm install && npm run serve
# → http://localhost:8080 (proxies /api to :8081)
```

Copy `.env.example` to `.env` if using MySQL instead of SQLite.

---

## What gets committed (and what doesn't)

The root [`.gitignore`](.gitignore) is set up so you only push **source code**, not junk from local dev or Canvas submissions.

| Commit ✅ | Ignore ❌ |
|-----------|-----------|
| HTML/CSS/JS/TS/Vue/Java/Python source | `node_modules/`, `dist/`, `target/`, `venv/` |
| `package.json`, `package-lock.json`, `pom.xml`, `requirements.txt` | `*.zip`, `*.pdf` (submission archives) |
| `zipcodes.json`, config files, `.env.example` | `**/submit folder/` (duplicate copies for grading) |
| Maven wrapper (`mvnw`, etc.) | `extra-credit/` |
| | `.env`, `*.db`, `*.pem` |

---

## First-time Git setup

From the repo root:

```powershell
git init
git add .
git status          # review what will be committed — should NOT list node_modules, submit folder, etc.
git commit -m "Initial commit: SWE 642 homework progression (HW1–HW4)"
```

Create an empty repo on GitHub, then:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/swe642-gmu-web-dev-journey.git
git branch -M main
git push -u origin main
```

**Before pushing**, run `git status` and spot-check a few paths:

- `hw3-angular-spring/node_modules` should **not** appear
- `hw3-angular-spring/submit folder` should **not** appear
- `hw4-vue-fastapi/.env` should **not** appear (`.env.example` is fine)

If something wrong shows up staged, it usually means the path isn't covered by `.gitignore` yet — add a rule and run `git rm -r --cached path/to/folder` to unstage it.

**Submodule warning?** If a project folder was previously its own Git repo, delete the nested `.git` folder inside it so the monorepo tracks all files:

```powershell
Remove-Item -Recurse -Force hw3-angular-spring\.git -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force hw4-vue-fastapi\.git -ErrorAction SilentlyContinue
git add .
```

---

## License

Educational / coursework use.
