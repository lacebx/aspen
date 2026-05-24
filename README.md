# Aspen, TVET Sponsorship Platform

A React and TypeScript web platform built to help students find and apply for TVET sponsorship programs. Technical education is expensive. This makes the funding side less painful.

Building something like this is birarenze work, because the students who need it most are often the ones with no roadmap for how to pay for it.

---

## What It Does

Aspen is a clean, focused web app that connects students with sponsorship opportunities for technical and vocational education (TVET). It includes an informational home, a dedicated TVET Sponsorship Program page, a blog, and an about section. Simple structure, real purpose.

---

## Pages

- **Home** (`Home.tsx`) - Landing page with platform overview
- **TVET Sponsorship Program** (`TVETSponsorshipProgram.tsx`) - Core program info and application guidance
- **Blog** (`Blog.tsx`) - Updates and student resources
- **About** (`About.tsx`) - Project and team background

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Styling:** Global CSS (`global.css`)
- **Build:** Create React App / standard React tooling
- **Entry:** `index.tsx` with `App.tsx` root

---

## Project Structure

```
aspen/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Blog.tsx
│   │   ├── Home.tsx
│   │   └── TVETSponsorshipProgram.tsx
│   ├── App.tsx
│   ├── global.css
│   ├── index.tsx
│   └── typings.d.ts
├── package.json
└── index.html
```

---

## Getting Started

Requires Node.js version 20 or higher.

```bash
# Clone the repo
git clone https://github.com/lacebx/aspen.git
cd aspen

# Install dependencies
npm install

# Run locally
npm start
```

Open your browser and go to `http://localhost:3000`.

---

## License

Apache 2.0
