# FX News Backend MVP

This is a minimal backend service that:
- Fetches real-time news from RSS feeds
- Classifies them (basic rule-based)
- Saves into SQLite
- Provides an API endpoint `/api/report/latest`

## Setup

```bash
git clone <your-repo>
cd fx-news-backend-mvp
npm install
cp .env.example .env
npm run worker   # fetch news
npm start        # start server
```

Open: http://localhost:3000/api/report/latest
