# Hackathon Starter

Flask backend + React/Vite frontend + Supabase.

## Structure
```
hackathon-starter/
├── backend/
│   ├── app.py               # Flask entry point
│   ├── supabase_client.py   # Supabase connection
│   ├── requirements.txt
│   └── routes/
│       └── example.py       # Example CRUD routes
└── frontend/
    ├── index.html
    ├── vite.config.js        # Proxies /api → Flask
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── pages/
        │   └── Home.jsx
        └── lib/
            ├── api.js        # Fetch wrapper
            └── supabase.js   # Supabase client
```

## Setup

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env          # add your Supabase keys
python app.py                 # → http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local    # add your Supabase keys
npm run dev                   # → http://localhost:5173
```

## Adding Features
- New API route: create `backend/routes/yourroute.py`, register blueprint in `app.py`
- New page: create `frontend/src/pages/YourPage.jsx`, add `<Route>` in `App.jsx`

## Deploy
- **Frontend** → Vercel (root: `/frontend`)
- **Backend** → Railway or Render (root: `/backend`, start: `python app.py`)
- Set env vars in each platform's dashboard
