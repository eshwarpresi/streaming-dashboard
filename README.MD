🎬 Streaming Dashboard App

A Netflix-style streaming dashboard built using Next.js 14, TypeScript, and Tailwind CSS, featuring real-time movie browsing powered by the OMDb API. The app includes a hero banner, dynamic movie rows, and a full detail page for each movie.

🌟 Features
🎥 Core Features

Hero Banner showing the featured movie

Dynamic Movie Categories populated from external API

Movie Detail Page with posters, descriptions, and metadata

Optimized Images using Next.js <Image />

Smooth Horizontal Scrolling Rows

Responsive UI across all devices

Lightning-fast Server Components fetching movies at build/runtime

🛠️ Technical Highlights

Next.js 14 App Router (Server Components + Dynamic Routes)

TypeScript-based API response typing

Environment Variables for secure API key usage

Reusable Components (HeroBanner, MovieRow, MovieCard)

Vercel Deployment Optimized

🚀 Live Demo

🔗 Live URL: https://streaming-dashboard-gamma.vercel.app/

📁 Repository

🔗 GitHub Repo: https://github.com/eshwarpresi/streaming-dashboard.git

🛠️ Tech Stack

Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS
API: OMDb API
Deployment: Vercel

📦 Features Implemented
✅ Phase 1 — API & Setup

Next.js 14 + TypeScript project setup

Tailwind CSS integration

.env.local with secure API key

TypeScript interfaces for OMDb movie data

✅ Phase 2 — Homepage

Server-side API fetching using fetch()

Hero Banner using <Image fill priority />

Reusable MovieRow component

Movie posters using <Link> + <Image>

Scrollable and responsive UI

✅ Phase 3 — Dynamic Routing

Dynamic route: app/movie/[id]/page.tsx

Movie detail page with API fetch by ID

Responsive detail layout

✅ Phase 4 — Deployment

Vercel deployment with env variables

Image domain configuration in next.config.js

🎮 How to Use

Browse movies on the homepage

Scroll horizontally through categories

Click any poster to open the detail page

View title, poster, release info, and full description

🧩 Installation & Setup
# Clone the repository
git clone https://github.com/eshwarpresi/streaming-dashboard.git

cd streaming-dashboard

# Install dependencies
npm install

# Run the development server
npm run dev


Open the app at:
➡️ http://localhost:3000

🚀 Scripts
Script	Description
npm run dev	Start development server
npm run build	Create production build
npm start	Run production build
npm run lint	Lint the project
📄 Environment Variables

Create a .env.local file:

OMDB_API_KEY=your_api_key_here

📞 Contact

GitHub: @eshwarpresi
Project: https://github.com/eshwarpresi/streaming-dashboard

Live Demo: https://streaming-dashboard-gamma.vercel.app/

📝 Note

This project uses the OMDb API for movie data. Some movie results may depend on API limitations and available fields.