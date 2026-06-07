# GMU Web Development Journey

**SWE 642 — Web Application Development** · George Mason University

A semester-long coursework repo where the same **GMU Computer Science Department website** and **student interest survey** are rebuilt four times — each homework adds a new layer of the web stack. The goal is not a polished product; it is to practice how real web apps are structured, validated, hosted, and connected to a backend.

> **Disclaimer:** These are **learning exercises** from class, not production applications. Code quality, security hardening, and deployment configs reflect assignment requirements and experimentation — not industry best practices.

**Live repo:** [github.com/VuNguyen123456/gmu-web-dev-journey](https://github.com/VuNguyen123456/gmu-web-dev-journey)

---

## Table of Contents

- [Why this repo exists](#why-this-repo-exists)
- [The progression at a glance](#the-progression-at-a-glance)
- [Repository structure](#repository-structure)
- [The survey domain](#the-survey-domain)
- [HW1 — Static site (HTML/CSS)](#hw1--static-site-htmlcss)
- [HW2 — Bootstrap & JavaScript](#hw2--bootstrap--javascript)
- [HW3 — Angular + Spring Boot](#hw3--angular--spring-boot)
- [HW4 — Vue 3 + FastAPI](#hw4--vue-3--fastapi)
- [Angular vs Vue comparison](#angular-vs-vue-comparison)
- [REST API reference](#rest-api-reference)
- [Prerequisites](#prerequisites)
- [Running everything locally](#running-everything-locally)
- [What gets committed](#what-gets-committed)
- [What I learned](#what-i-learned)
- [Possible improvements](#possible-improvements)
- [License](#license)

---

## Why this repo exists

Most web dev courses teach concepts in isolation: HTML one week, JavaScript the next, then a framework, then a backend. SWE 642 takes the opposite approach — **one problem domain, four implementations** — so you can actually *feel* what each technology buys you:

| Stage | You stop doing… | You start doing… |
|-------|-----------------|------------------|
| HW1 | — | Hand-writing pages, styling with CSS, hosting static files |
| HW2 | Relying only on HTML5 validation | Client-side logic, cookies, AJAX data loading |
| HW3 | Full page reloads between views | SPA routing, reactive forms, REST + database persistence |
| HW4 | — | Re-implementing the same SPA in a second framework to compare tradeoffs |

Every homework shares GMU branding (green `#006633`, gold `#FFCC33`) and the same survey fields, so differences between assignments are mostly **architectural**, not cosmetic.

---

## The progression at a glance

| HW | Folder | Frontend | Backend / hosting | Key skills |
|----|--------|----------|-------------------|------------|
| **1** | [`hw1-static-site`](hw1-static-site) | Plain HTML + W3.CSS | AWS S3 + EC2 (Apache) | Semantic markup, CSS layout, static deployment |
| **2** | [`hw2-bootstrap-js`](hw2-bootstrap-js) | Bootstrap 5 + vanilla JS | Static (S3) | Responsive UI, regex validation, cookies, Axios |
| **3** | [`hw3-angular-spring`](hw3-angular-spring) | Angular 17 + TypeScript | Spring Boot 3 + MySQL | Components, reactive forms, JPA, REST CRUD |
| **4** | [`hw4-vue-fastapi`](hw4-vue-fastapi) | Vue 3 + JavaScript | FastAPI + SQLite/MySQL | Options API, `v-model`, SQLModel, dev proxy |

---

## Repository structure

```
gmu-web-dev-journey/
├── README.md
├── .gitignore
│
├── hw1-static-site/          # HW1 — static HTML/CSS pages + images
│   ├── index.html            # Personal landing / portfolio page
│   ├── csdep.html            # GMU CS Department page
│   ├── survey.html           # Survey form (HTML5 validation)
│   └── README.txt            # AWS S3 + EC2 deployment notes
│
├── hw2-bootstrap-js/         # HW2 — same pages + Bootstrap + JS
│   ├── index.html
│   ├── csdep.html
│   ├── survey.html           # Validation, cookies, zip lookup
│   └── zipcodes.json         # Local zip → city/state data
│
├── hw3-angular-spring/       # HW3 — full-stack Angular + Spring Boot
│   ├── src/app/              # Angular components (home, survey, list)
│   ├── backend/              # Spring Boot REST API
│   ├── documentation.md
│   └── package.json
│
└── hw4-vue-fastapi/          # HW4 — full-stack Vue + FastAPI
    ├── src/                  # Vue pages, router, services
    ├── app/                  # FastAPI backend (routers, models, CRUD)
    ├── vue-vs-angular-comparison.txt
    ├── requirements.txt
    └── .env.example
```

---

## The survey domain

All four homeworks revolve around a **GMU CS Department student interest survey**. By HW3/HW4 the data model is fully typed and persisted:

| Field | Type | Notes |
|-------|------|-------|
| `firstName` | string | Letters only (validated client + server side) |
| `lastName` | string | Letters only |
| `streetAddress` | string | Required |
| `city` | string | Auto-filled from zip (HW2+) |
| `state` | string | Auto-filled from zip (HW2+) |
| `zip` | string | Validated against `zipcodes.json` |
| `telephone` | string | Pattern-validated in SPA versions |
| `email` | string | Email format |
| `surveyDate` | string | Date of visit |
| `likedMost` | string[] | Multi-select checkboxes (students, location, campus, etc.) |
| `interestSource` | string | Radio: friends, TV, internet, other |
| `recommendation` | enum | Very Likely / Likely / Unlikely |
| `comments` | string | Optional free text |

### Pages (HW1–HW2)

- **`index.html`** — Personal home page with About section and tabbed project panels
- **`csdep.html`** — Department landing page with GMU styling, smooth scroll, accordion sections
- **`survey.html`** — The survey form itself, linked from the department page

### Routes (HW3–HW4)

| Route | Purpose |
|-------|---------|
| `/` | Home — navigation hub |
| `/survey` | Create a new survey |
| `/survey/edit/:id` (Angular) or `/survey/:id` (Vue) | Edit existing survey |
| `/student-list` | View all submissions, edit, delete |

---

## HW1 — Static site (HTML/CSS)

**Folder:** [`hw1-static-site`](hw1-static-site)

### Stack

- HTML5, CSS3
- [W3.CSS](https://www.w3schools.com/w3css/) for layout and typography
- Font Awesome for icons
- No JavaScript framework — browser-native behavior only

### What it does

HW1 establishes the visual identity and page structure:

- **Responsive navigation** using W3.CSS grid columns
- **GMU-themed styling** — green headings, gold accents, bordered heading boxes
- **Survey form** with HTML5 `required`, `autocomplete`, and input types (`email`, etc.)
- **Image assets** for portfolio and department pages

### AWS deployment (course requirement)

HW1 was deployed to two AWS targets (documented in [`hw1-static-site/README.txt`](hw1-static-site/README.txt)):

**Amazon S3 — static website hosting**
- Public-read bucket policy
- Index and error document configuration
- Website endpoint for static file serving

**Amazon EC2 — Apache**
- Amazon Linux 2, `t2.micro`
- Security group: HTTP (80) open, SSH (22) restricted to my IP
- Apache (`httpd`) serving files from `/var/www/html/`
- Files uploaded via `scp`

### Run locally

```bash
cd hw1-static-site
python -m http.server 8000
# → http://localhost:8000
```

Open `index.html`, `csdep.html`, or `survey.html` in the browser.

---

## HW2 — Bootstrap & JavaScript

**Folder:** [`hw2-bootstrap-js`](hw2-bootstrap-js)

### Stack

- Everything from HW1, plus:
- **Bootstrap 5.3** — navbar, grid (`row` / `col-md-6`), responsive layout
- **Vanilla JavaScript** — validation, cookies, DOM manipulation
- **Axios** — HTTP GET for zip code lookup

### What changed from HW1

| Feature | Implementation |
|---------|----------------|
| Navigation | Bootstrap dark navbar replacing W3 top bar |
| Form validation | Custom JS on submit — regex, min checkbox count, email check |
| Inline errors | `<span id="...-error">` elements next to each field |
| Reset button | Clears form and all error messages |
| Cookies | Stores visitor name for 7 days; personalized greeting on return |
| Zip lookup | `axios.get('zipcodes.json')` → auto-fill city & state |
| Alert summary | `alert()` lists all validation failures at once |

### Validation rules (survey)

- **Username:** letters only (`/^[A-Za-z]*$/`)
- **Street address:** alphanumeric + spaces, commas, apostrophes, hyphens
- **Campus checkboxes:** at least 2 selected
- **Email:** optional, but must be valid format if provided
- **Interest source radio:** exactly one required

### Run locally

Axios needs HTTP (not `file://`) to load `zipcodes.json`:

```bash
cd hw2-bootstrap-js
python -m http.server 8000
# → http://localhost:8000/survey.html
```

---

## HW3 — Angular + Spring Boot

**Folder:** [`hw3-angular-spring`](hw3-angular-spring)

### Stack

| Layer | Technology |
|-------|------------|
| Frontend | Angular 17, TypeScript, standalone components |
| Forms | Angular Reactive Forms (`FormBuilder`, `Validators`) |
| Routing | Angular Router |
| HTTP | `HttpClient` + RxJS Observables |
| Backend | Spring Boot 3.5, Java 17 |
| Persistence | Spring Data JPA + MySQL |
| API port | `8081` |
| Frontend port | `4200` |

### Architecture

```
Browser (localhost:4200)
    │
    │  HttpClient → GET/POST/PUT/DELETE
    ▼
Spring Boot (localhost:8081)
    │
    │  JPA / Hibernate
    ▼
MySQL (student_survey database)
```

### Frontend components

| Component | Route | Responsibility |
|-----------|-------|----------------|
| `HomeComponent` | `/` | GMU header + nav links |
| `StudentSurveyComponent` | `/survey`, `/survey/edit/:id` | Create/edit form (shared component, edit mode via route param) |
| `StudentListComponent` | `/student-list` | Table of all surveys, delete, link to edit |

**Key files:**
- `src/app/app.routes.ts` — route definitions
- `src/app/services/student-survey.service.ts` — centralized API client
- `src/app/student-survey/student-survey.component.ts` — reactive form + zip validation

### Backend structure

```
backend/src/main/java/edu/gmu/studentsurvey/
├── controller/StudentSurveyController.java   # REST endpoints
├── model/StudentSurvey.java                  # JPA entity
├── repository/StudentSurveyRepository.java   # Spring Data repo
└── exception/                                # 404 handling
```

### Database setup

HW3 expects a local MySQL database named `student_survey`. Credentials are **not** stored in the repo — set them via environment variables before starting the backend:

```powershell
# PowerShell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your_password_here"
```

```bash
# bash
export DB_USERNAME=root
export DB_PASSWORD=your_password_here
```

Create the database before starting the backend:

```sql
CREATE DATABASE student_survey;
```

Hibernate `ddl-auto=update` will create/update tables automatically on startup.

See [`backend/application-local.properties.example`](hw3-angular-spring/backend/application-local.properties.example) for an optional local override file.

### Run locally

**Terminal 1 — Spring Boot backend:**
```bash
cd hw3-angular-spring/backend
./mvnw spring-boot:run
# API → http://localhost:8081/api/surveys
```

**Terminal 2 — Angular frontend:**
```bash
cd hw3-angular-spring
npm install
ng serve
# App → http://localhost:4200
```

Start the backend first. Without it, the survey form and list page will fail on HTTP requests.

---

## HW4 — Vue 3 + FastAPI

**Folder:** [`hw4-vue-fastapi`](hw4-vue-fastapi)

### Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vue 3 (Options API), Vue Router 4 |
| Forms | Plain object + `v-model` two-way binding |
| HTTP | Native `fetch()` in `StudentServeyService.js` |
| Backend | FastAPI, SQLModel, Uvicorn |
| Database | SQLite (default) or MySQL (via `.env`) |
| API port | `8081` |
| Frontend port | `8080` (dev server proxies `/api` → backend) |

### Architecture

```
Browser (localhost:8080)
    │
    │  fetch('/api/surveys')  ← proxied by vue.config.js
    ▼
FastAPI / Uvicorn (localhost:8081)
    │
    │  SQLModel / SQLAlchemy
    ▼
SQLite (./student_survey.db)  OR  MySQL
```

### Frontend pages

| Page | Route | File |
|------|-------|------|
| Home | `/` | `src/pages/Home.vue` |
| Survey | `/survey`, `/survey/:id` | `src/pages/StudentSurvey.vue` |
| List | `/student-list` | `src/pages/StudentList.vue` |

**Key files:**
- `src/router/index.js` — Vue Router config
- `src/services/StudentServeyService.js` — fetch wrapper with FastAPI error parsing
- `vue.config.js` — dev-server proxy to port 8081
- `app/routers/surveys.py` — REST routes
- `app/crud.py` — database operations

### Database options

**SQLite (default, zero config):**
- Tables created automatically on startup
- Database file: `student_survey.db` (gitignored)

**MySQL (optional):**
```bash
cp .env.example .env
# Edit DATABASE_URL with your credentials
```

### Run locally

**Terminal 1 — FastAPI backend:**
```bash
cd hw4-vue-fastapi
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8081
# Docs → http://localhost:8081/docs  (Swagger UI)
```

**Terminal 2 — Vue frontend:**
```bash
cd hw4-vue-fastapi
npm install
npm run serve
# App → http://localhost:8080
```

---

## Angular vs Vue comparison

HW4 was intentionally built to mirror HW3. A detailed write-up lives in [`hw4-vue-fastapi/vue-vs-angular-comparison.txt`](hw4-vue-fastapi/vue-vs-angular-comparison.txt). Summary:

### Similarities

- Component + template separation
- Client-side routing (home, survey, list)
- Conditional rendering and list loops
- Same CSS class names for consistent look-and-feel
- REST API with identical CRUD operations
- Create vs edit mode determined by route parameter

### Biggest differences

| Concern | Angular (HW3) | Vue (HW4) |
|---------|---------------|-----------|
| Language | TypeScript | JavaScript |
| Forms | `FormGroup`, `formControlName`, `Validators` | Plain object + `v-model` |
| HTTP | `HttpClient` + Observables | `fetch()` promises |
| DI | Constructor injection | ES module imports |
| Checkboxes | Custom toggle helpers | Native `v-model` on array |
| Backend | Spring Boot + JPA | FastAPI + SQLModel |
| Boilerplate | More setup, stronger typing | Less ceremony, faster to write |

---

## REST API reference

Both HW3 and HW4 expose the same API shape under `/api/surveys`:

| Method | Endpoint | Description | Success |
|--------|----------|-------------|---------|
| `GET` | `/api/surveys` | List all surveys | `200` + JSON array |
| `GET` | `/api/surveys/{id}` | Get one survey | `200` + JSON object |
| `POST` | `/api/surveys` | Create survey | `200` + created object |
| `PUT` | `/api/surveys/{id}` | Replace survey | `200` + updated object |
| `DELETE` | `/api/surveys/{id}` | Delete survey | `204` No Content |

**Example create (curl):**
```bash
curl -X POST http://localhost:8081/api/surveys \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Doe",
    "streetAddress": "4400 University Dr",
    "city": "Fairfax",
    "state": "VA",
    "zip": "22030",
    "telephone": "703-555-0100",
    "email": "jdoe@gmu.edu",
    "surveyDate": "2026-01-15",
    "likedMost": ["students", "campus"],
    "interestSource": "internet",
    "recommendation": "Very Likely",
    "comments": "Great campus visit!"
  }'
```

---

## Prerequisites

| Tool | Used in | Version (approx.) |
|------|---------|-------------------|
| Modern browser | All | Chrome, Firefox, Edge |
| Python 3 | HW1–HW2 local server, HW4 backend | 3.10+ |
| Node.js + npm | HW3, HW4 frontends | 18+ |
| Angular CLI | HW3 | 17.x (`npm install -g @angular/cli`) |
| Java JDK | HW3 backend | 17 |
| Maven | HW3 backend | via `./mvnw` wrapper |
| MySQL | HW3 (required), HW4 (optional) | 8.x |
| pip | HW4 backend | latest |

---

## Running everything locally

Quick reference — run each homework independently; they do not depend on each other.

```bash
# HW1
cd hw1-static-site && python -m http.server 8000

# HW2
cd hw2-bootstrap-js && python -m http.server 8000

# HW3 (two terminals, MySQL must be running)
cd hw3-angular-spring/backend && ./mvnw spring-boot:run
cd hw3-angular-spring && npm install && ng serve

# HW4 (two terminals)
cd hw4-vue-fastapi && pip install -r requirements.txt && uvicorn app.main:app --reload --port 8081
cd hw4-vue-fastapi && npm install && npm run serve
```

---

## What gets committed

The root [`.gitignore`](.gitignore) keeps the repo lean — **source only, no build artifacts or secrets**.

| ✅ Committed | ❌ Ignored |
|-------------|-----------|
| HTML, CSS, JS, TS, Vue, Java, Python source | `node_modules/`, `dist/`, `target/`, `venv/` |
| `package.json`, lock files, `pom.xml`, `requirements.txt` | `*.zip`, `*.pdf` (submission archives) |
| `zipcodes.json`, `.env.example`, Maven wrapper | `**/submit folder/` |
| Images used by the static sites | `.env`, `*.db`, `*.pem`, `extra-credit/` |
| | `application-local.properties` (local DB overrides) |

Before pushing, always run `git status` and confirm heavy folders are absent.

---

## What I learned

**HW1 — Foundations matter.** You can ship a credible-looking site with nothing but HTML and CSS. Deployment (S3 vs EC2) teaches that "hosting" is not one thing — static buckets and web servers solve different problems.

**HW2 — JavaScript fills the gaps HTML leaves.** Validation, cookies, and AJAX are the bridge between static pages and interactive apps. You feel why frameworks exist once manual DOM updates get repetitive.

**HW3 — Structure scales complexity.** Components, services, reactive forms, and a REST API turn a form into a real application. Spring Boot + JPA makes persistence mostly declarative; Angular's typing catches bugs early.

**HW4 — Frameworks are choices, not truths.** Vue + FastAPI achieves the same user-facing result with less boilerplate. Comparing both versions side-by-side is more educational than mastering either one in isolation.

---

## Possible improvements

If revisiting these projects outside of coursework:

- [ ] Add Docker Compose for MySQL + both backends
- [ ] Unify HW3/HW4 behind one shared OpenAPI spec
- [ ] Add CI (GitHub Actions) to lint and build each sub-project
- [ ] Deploy HW3/HW4 frontend to GitHub Pages or Netlify with a hosted API
- [ ] Add unit tests for validation logic (HW2) and API endpoints (HW3/HW4)
- [ ] Convert HW4 to Vue Composition API + TypeScript for parity with Angular

---

## License

Educational / coursework use. Not licensed for commercial use.

---

<p align="center">
  <sub>George Mason University · SWE 642 · Spring 2026</sub>
</p>
