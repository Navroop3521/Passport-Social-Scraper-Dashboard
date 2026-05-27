# Social Media Scraper Dashboard

A full-stack Next.js web application designed to fetch, process (NLP), and visualize passport-related posts across major social platforms. The dashboard features advanced NLP simulation for translation, categorization, summarization, and gibberish filtering.

## 🚀 Features

- **Real-time Dashboard:** Built with Next.js App Router and React.
- **Mock Data Generator:** Simulates scraping passport-related posts from platforms like Twitter, Facebook, LinkedIn, TikTok, etc.
- **Simulated NLP Pipeline:** 
  - Translates posts to 10 languages (en, hi, pa, es, fr, de, ar, zh, ru, ja).
  - Categorizes posts (Application, Renewal, Tatkal, Visa, Scams, etc.).
  - Summarizes content concisely.
  - Filters out gibberish/spam posts.
  - Basic Sentiment Analysis (Positive, Neutral, Negative).
- **Advanced Filtering:** Filter by platform, category, search term.
- **Export Functionality:** Export data to CSV and PDF formats.
- **Premium UI:** Custom Vanilla CSS featuring glassmorphism, responsive grids, and micro-animations.

## 🛠️ Tech Stack

- **Frontend:** Next.js (React), Vanilla CSS, Lucide React (Icons).
- **Backend:** Next.js API Routes.
- **Utilities:** `date-fns` (Date formatting), `papaparse` (CSV Export), `jspdf` & `jspdf-autotable` (PDF Export).

## 📦 Installation & Setup

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repo-url>
   cd didi
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Architecture

- **`src/lib/mockData.ts`**: Core logic for generating realistic dummy data representing scraped social media posts.
- **`src/lib/nlpService.ts`**: Mock implementation of the NLP pipeline that would normally connect to an LLM (like Google Gemini).
- **`src/app/api/posts/route.ts`**: Backend REST API endpoint providing filtering and pagination logic.
- **`src/components/Dashboard.tsx`**: The main container handling state, API fetching, and layout.
- **`src/components/PostCard.tsx`**: The UI component representing an individual processed post.
- **`src/app/globals.css`**: The design system.

## 🔮 Future Enhancements (Real-world usage)

To transition this from a mock prototype to production:
1. **Scraping:** Connect the backend to a scraping service like Apify.
2. **NLP:** Replace `nlpService.ts` with real LLM API calls (e.g., using Gemini SDK).
3. **Database:** Replace the in-memory cache with a PostgreSQL database (via Prisma) to persist posts permanently.
