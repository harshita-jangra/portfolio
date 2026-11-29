# Project Brief — Harshita Jangra Developer Portfolio

> **Status:** Planning document (confirmed information only; items marked `PENDING` or `PENDING VERIFICATION` must not be filled in or assumed).
> **Package Manager Constraint:** Use `npm` only (never Yarn or pnpm).

---

## 1. Identity

- **Name:** Harshita Jangra
- **Title:** Full Stack Developer
- **Tagline:** "Where algorithms meet full stack"
- **Motto:** "Build things that matter"
- **Location:** Ghaziabad, India
- **Intro (draft):** "I'm a full stack developer who is also learning DSA, GenAI and data science, and I want to build things that genuinely solve problems."

### Education
- **Degree:** BTech in CS (AI/ML)
- **Institution:** Mirai School of Technology
- **Current Year & Graduation:** 2nd year, graduating 2029
- **Grades (use exact labels):**
  - `Mirai Year 1 CGPA: 8.6`
  - `AKTU Year 1 CGPA: 7.06`
- **Omissions & Pending Items:**
  - Do NOT show 10th or 12th marks.
  - School names: `PENDING` (do not include).

---

## 2. Career Goals

- **Opportunities:** Open to internships and freelance work.
- **Focus:** Interested in AI products. No specific dream company.
- **Short-Term Goal:** Build one big project.
- **Long-Term Goal:** Start her own startup.
- **Brand / Image to Communicate:** Creative and different.

---

## 3. Skills

> **Presentation Rule:** All skills are at **Intermediate** level. Show where each was used rather than percentage bars.

- **Languages:** C++, C, Python, JavaScript
- **Frontend:** HTML, CSS, React, Tailwind CSS, Redux
- **Backend / Database:** Node.js, Express, MongoDB, MySQL
- **Tools:** Git/GitHub, VS Code, Vercel, Render, Postman, Antigravity

---

## 4. Projects (5 Cards)

### 1. LabVault
- **Description:** Lab equipment issue-return tracking for institutional labs.
- **Context:** College assignment, built solo with some AI help.
- **Stack:** Node.js, Express, MongoDB (Mongoose), EJS
- **Confirmed Features:**
  - Login roles
  - Add/edit assets
  - Search
- **Pending Verification (do NOT list as features yet):**
  - Overdue detection: `PENDING VERIFICATION`
  - RBAC: `PENDING VERIFICATION`
  - Inspection workflow: `PENDING VERIFICATION`
- **Links:**
  - Live: https://assignment-2-lyart-one.vercel.app/auth/login
  - Repo: https://github.com/harshita-jangra/assignment-2

### 2. Helpdesk
- **Description:** Complaint and helpdesk management system (MERN).
- **Status (label honestly):** `Core MVP (~40% of assignment scope)`
- **Confirmed Features:**
  - Customer/admin registration and login
  - JWT auth and protected routes
  - Ticket creation with readable IDs (e.g. `TKT-1001`)
  - "My Tickets" dashboard with status filters
  - Ticket detail page
  - Reusable `TicketForm`
  - Rule that a customer can edit or delete a ticket only while it is `Open`
- **Links:**
  - Live: https://assignment6-amber.vercel.app/login
  - Repo: https://github.com/harshita-jangra/assignment6

### 3. Mocktail Menu
- **Description:** Web app with home, about, menu, recipe, wishlist, and add-to-cart (add/remove wishlist).
- **Tech Stack:** `PENDING`
- **Links:**
  - Live: https://assignment4-dusky-beta.vercel.app/
  - Repo: https://github.com/harshita-jangra/assignment4

### 4. CareBuddy
- **Description:** Android app for elderly people (location sharing, reminders, emergency call to a contact).
- **Context:** Built in a team of 3 at a 24-hour college hackathon with AI assistance.
- **Her Part:** Location sharing.
- **Important Exclusion:** Do NOT claim fall detection (it was planned but not built).
- **Links:** `PENDING` (no links yet)

### 5. AI Viva Examiner
- **Status:** `In progress, idea stage`
- **Description:** An AI that conducts viva exams to solve a real problem in her college.
- **Links:** None

---

## 5. Open Source

- **PivotKit Contributions:**
  - Show a link to her GitHub contributions and a link to the release notes that credit her first contributions.
  - Do NOT show a fixed PR count.
  - Exact release link: `PENDING`
  - Fork: https://github.com/harshita-jangra/pivotkit

---

## 6. Links to Show

- **GitHub:** https://github.com/harshita-jangra
- **LinkedIn:** https://www.linkedin.com/in/harshita-a21b30380/
- **LeetCode:** https://leetcode.com/u/Harshita_247/
- **Codeforces:** https://codeforces.com/profile/Harshita_jangda
- **CodeChef:** https://www.codechef.com/users/harshiita

---

## 7. Design

- **Concept:** "Steel Blueprint"
- **Colour Palettes:**
  - **Dark mode:** Chrome Black `#0B0D10` (background), Deep Steel `#2B3A4A` (panels), Mirror Gray `#8A9099` (secondary text), Bright Silver `#E6E9EE` (main text), Cool Blue `#4FA3FF` (accent).
  - **Light mode:** Background `#F2F4F7`, text `#0B0D10`, accent `#1F6FD1`. A dark/light toggle is required.
- **Fonts:** Space Grotesk (headings), Inter (body), JetBrains Mono (labels), Caveat (handwritten notes).
- **Animation Rules:** Rich on desktop, lighter on mobile, disabled for `prefers-reduced-motion`.
- **Photo Frame Note:** Shown in a blueprint-style frame (rounded or hex crop, silver-blue border).

---

## 8. Tech Stack

- **Core:** React 18 + Vite (JavaScript)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **3D:** Three.js + React Three Fiber v8 + Drei v9
- **Icons:** `lucide-react`
- **Package Manager:** `npm` only (never Yarn or pnpm)
- **Backend:** None (no backend)
- **Deployment:** Vercel

---

## 9. Never-Show List

Do NOT include any of the following anywhere on the site:
- Phone number
- Home address
- 10th / 12th marks
- SIH
- Hackathon participation certificate
- Fall detection claim (CareBuddy)
- Personal story section

---

## 10. Proposed Folder Structure

- `src/components`
- `src/sections`
- `src/data`
- `src/hooks`
- `src/styles`
- `public/images`

---

## 11. Component Plan

> **Content Rule:** All personal content lives in one data file under `src/data`.

- **Shared Components (`src/components`):**
  - Navigation / header, theme toggle (dark/light), section wrapper/heading, project card, skill badge/usage display, social/coding profile links, photo frame, and footer.
- **Section Components (`src/sections`):**
  - **Hero / Identity:** Name, title, tagline, motto, location, intro, and photo frame.
  - **Education & Goals:** Mirai School of Technology (BTech CS AI/ML, 2nd year, graduating 2029), `Mirai Year 1 CGPA: 8.6`, `AKTU Year 1 CGPA: 7.06`, and career goals (internships/freelance, AI products, short-term big project, long-term startup).
  - **Skills:** Intermediate-level skills grouped by Languages, Frontend, Backend/DB, and Tools, showing where each was used instead of percentage bars.
  - **Projects:** 5 cards (LabVault, Helpdesk, Mocktail Menu, CareBuddy, AI Viva Examiner) with honest status labels and confirmed features only.
  - **Open Source:** PivotKit contributions (link to GitHub contributions and release notes crediting first contributions; no fixed PR count).
  - **Links / Contact:** GitHub, LinkedIn, LeetCode, Codeforces, and CodeChef links.

---

## 12. Pending Information

- School names
- Mocktail Menu tech stack
- CareBuddy links
- Exact PivotKit release link
- Resume PDF
- LabVault features pending verification (overdue detection, RBAC, inspection workflow)
