<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=22&duration=2800&pause=900&color=A855F7&background=00000000&center=true&vCenter=true&width=700&lines=%E2%9A%A1+Visual+n8n-Style+AI+Workflow+Builder;%F0%9F%A4%96+Drag+%E2%80%A2+Connect+%E2%80%A2+Automate+%E2%80%A2+Deploy;%F0%9F%94%8C+Custom+REST+APIs+%2B+OpenAI+%2B+Maps+%2B+Weather;%F0%9F%92%BB+Export+Clean+JSON%2C+JS%2C+TS+%26+Python+Code" alt="NOVA Animated Typing" />
</p>
<p align="center">
<img width="988" height="423" alt="Screenshot 2026-12-20 101211" src="https://github.com/user-attachments/assets/1a96812e-becf-4cb6-a8f8-0fb4b3338568" />

</p>

<h1 align="center">NOVA — No-Code Virtual Agents Platform</h1>

<p align="center">
  Build, connect, and test AI agents visually — inspired by n8n-style workflow automation. Draw your logic, plug in your API keys, preview in real time, and export clean JSON/code in minutes.
</p>

<p align="center">
  <a href="https://github.com/kpuri9134-eng/NOVA--No-Code-AI-Assistance">
    <img src="https://img.shields.io/badge/GitHub-NOVA-181717?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="https://nextjs.org">
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js" alt="Next.js" />
  </a>
  <a href="https://convex.dev">
    <img src="https://img.shields.io/badge/Convex-Backend-F37021?style=for-the-badge&logo=convex&logoColor=white" alt="Convex" />
  </a>
  <a href="https://tailwindcss.com">
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  </a>
  <a href="https://vercel.com">
    <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel" alt="Vercel" />
  </a>
</p>

---<!-- Animated Typing Header -->
<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=26&duration=3000&pause=1000&color=7C3AED&center=true&vCenter=true&width=650&lines=NOVA+%E2%80%94+No-Code+AI+Agents+Platform;Drag+%E2%80%A2+Connect+%E2%80%A2+Automate+%E2%80%A2+Deploy;Built+with+Next.js%2C+Convex%2C+Clerk+%26+Tailwind" alt="NOVA Typing SVG" />
</p>

<!-- Animated Waving Header -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4c1d95,100:7c3aed&height=120&section=header&animation=fadeIn" width="100%" />
</p>

## ✨ Overview

**NOVA** is a full-stack, no-code platform for designing and running **AI Virtual Agents** using a visual node-based canvas. Instead of writing complex orchestration scripts from scratch, users can drag and connect workflow nodes (Start, End, LLM, API, If/Else, While Loop, For Loop, and User Approval), attach custom REST APIs and API keys, test the agent inside a live chat preview, and export the generated workflow code.

---

## 📸 Screenshots

| Authentication (Clerk) | Dashboard & Credits |
| :---: | :---: |
<img width="1920" height="1080" alt="Screenshot (840)" src="https://github.com/user-attachments/assets/bf0817ea-5505-4b32-b83f-420c18f198ae" />


| My Agents Workspace | Visual Workflow Builder |
| :---: | :---: |
<img width="1920" height="1080" alt="Screenshot (843)" src="https://github.com/user-attachments/assets/bd630f1d-6cba-4d1f-8340-214f7c3938ea" />


<p align="left">
  <b>Live Agent Preview & Chat Interface</b><br />
  <img width="1920" height="1080" alt="Screenshot (844)" src="https://github.com/user-attachments/assets/2d189994-f192-4f20-9223-d703e22b7ac3" />


</p>
<p align="left">
  <b>Main Dashboard</b>
 <img width="1920" height="1080" alt="Screenshot (842)" src="https://github.com/user-attachments/assets/b6b3ea19-1ff3-4f0d-b2dd-5e9ede2b87d0" />

</p>

---

## 🚀 Key Features

### 🧩 Visual Workflow Builder
* **Drag-and-Drop Canvas** — Design n8n-style agent flows visually with React Flow.
* **Control & Logic Nodes** — Includes `Start`, `End`, `If/Else`, `While Loop`, `For Loop`, `LLM`, `API`, and `User Approval`.
* **Live State & Configuration** — Configure agent instructions, chat history toggle, model selection, and API keys from the right-hand inspector panel.

### 📊 Dashboard & Workspace
* **Real-Time Metrics** — Track available credits, saved agents, chat messages, notifications, media jobs, and live Convex tables.
* **Authentication & Credits** — Secure Google & email sign-in powered by Clerk, with credit management and upgrade flows.

### 🔌 API & Media Integrations
* **Weather API** — Real-time weather lookups (OpenWeatherMap / Open-Meteo).
* **Google Maps API** — Directions, geocoding, and places search.
* **Custom REST API Node** — Connect any external API using your own API keys.
* **Media Generation** — Image generation (DALL·E 3), video generation, and Text-to-Speech (OpenAI TTS) with usage limits.

### 💻 Developer-Friendly Exports
* **JSON Workflows** — Clean, structured node-and-edge JSON representations for every agent.
* **Multi-Language Code Generation** — Generate, copy, or download JavaScript, Python, or TypeScript code directly from your visual flow.
* **Per-Agent API Key Management** — Configure and save keys per workflow directly in the builder.

---
<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" />
</p>
## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 15, React 19, TypeScript |
| **Styling & UI** | Tailwind CSS, Shadcn UI |
| **Backend & Database** | Convex (Serverless functions & real-time tables) |
| **Authentication** | Clerk (Google OAuth & Email) |
| **Payments** | Razorpay |
| **Deployment** | Vercel |

---

## 🚦 Getting Started

### Prerequisites
* **Node.js** 18+
* **npm** or **yarn**
* **Git**

<p align="center">
  <img src="https://img.shields.io/github/stars/kpuri9134-eng/NOVA--No-Code-AI-Assistance?style=for-the-badge&color=7c3aed" />
  <img src="https://img.shields.io/github/forks/kpuri9134-eng/NOVA--No-Code-AI-Assistance?style=for-the-badge&color=2563eb" />
  <img src="https://img.shields.io/github/issues/kpuri9134-eng/NOVA--No-Code-AI-Assistance?style=for-the-badge&color=ec4899" />
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:7c3aed,50:4c1d95,100:0f172a&height=120&section=footer&animation=fadeIn" width="100%" />
</p>
