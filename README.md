# ResumeIQ ATS Checker

The premium AI-powered platform to analyze, optimize, and perfect your resume for ATS systems.

## Deployment Architecture
- **Frontend**: React + Vite (Hosted on Vercel)
- **Backend**: FastAPI (Hosted on Render)
- **Database & Storage**: Supabase
- **AI Engine**: Google Gemini API

---

## 1. Local Setup

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate # Mac/Linux
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## 2. Environment Variables

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:8000
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Backend (`backend/.env`)
```env
PORT=8000
ENVIRONMENT=development
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=your-supabase-url
SUPABASE_KEY=your-supabase-service-role-key
GEMINI_API_KEY=your-gemini-api-key
```

---

## 3. Vercel Deployment (Frontend)
1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click "Add New Project".
3. Import your GitHub repository.
4. Set the **Framework Preset** to `Vite`.
5. Set the **Root Directory** to `frontend`.
6. Add the environment variables from your `.env` file (`VITE_API_URL`, etc.). Set `VITE_API_URL` to your Render backend URL once deployed.
7. Click **Deploy**.

---

## 4. Render Deployment (Backend)
1. Go to [Render](https://render.com/) and click "New Web Service".
2. Connect your GitHub repository.
3. Set the **Root Directory** to `backend`.
4. Set the **Environment** to `Python 3`.
5. Set the **Build Command** to `pip install -r requirements.txt`.
6. Set the **Start Command** to `uvicorn main:app --host 0.0.0.0 --port $PORT`.
7. Add the environment variables (`SUPABASE_URL`, `SUPABASE_KEY`, `GEMINI_API_KEY`, `FRONTEND_URL`). Set `FRONTEND_URL` to your Vercel frontend URL.
8. Click **Create Web Service**.

---

## 5. Supabase Setup
1. Create a new Supabase project.
2. In the Dashboard, go to **Storage** and create a new public bucket named `resumes`.
3. (Optional) Run the following SQL in the SQL Editor to create the resumes table:
   ```sql
   create table resumes (
     id uuid default uuid_generate_v4() primary key,
     user_id uuid references auth.users(id),
     file_url text not null,
     filename text,
     created_at timestamp with time zone default now()
   );
   ```

## 6. Troubleshooting
- **CORS Errors**: Ensure that the `FRONTEND_URL` environment variable on your Render backend exactly matches your Vercel deployment URL (without a trailing slash).
- **PDF Extraction Failing**: Ensure `PyMuPDF` is correctly installed. Some Linux environments might require additional system dependencies for `PyMuPDF` depending on the python version.
- **Unauthorized Errors**: Ensure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct on Vercel. Ensure `SUPABASE_KEY` (Service Role Key) is used on Render.
