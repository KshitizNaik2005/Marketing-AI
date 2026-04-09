# 🚀 Marketing-AI — AI-Powered Social Media Marketing Automation

Marketing-AI is a full-stack AI-powered marketing automation platform that helps users create posts, predict the best posting time, estimate engagement scores, and manage campaigns efficiently.

This project integrates:

* 🌐 React Frontend (Vite)
* ⚙️ Node.js + Express Backend
* 🧠 Python Machine Learning Service
* 🗄️ MongoDB Atlas Database
* 🤖 AI Caption Generator (with fallback support)

---

# 📌 Features

## 🔐 Authentication

* User Registration
* Secure Login (JWT-based)
* Protected Routes
* Profile Management

## 📝 Post Creation

* Create social media posts
* Schedule posting dates
* Save posts to MongoDB
* Platform selection (Instagram, Facebook, Twitter, LinkedIn)

## 🤖 AI Caption Generator

* Generates marketing captions
* Uses Gemini API (optional)
* Includes fallback template if AI fails

## 🧠 Machine Learning Features

* Predict Best Posting Time
* Suggest Smart Schedule
* Predict Engagement Score
* Platform-specific recommendations

## 📊 Dashboard

* View total campaigns
* View total posts
* Platform distribution chart
* Export Posts & Campaigns

## 🧾 Export System

* Export Posts
* Export Campaign Data

---

# 🏗️ Project Structure

```
Marketing-AI/
│
├── client/               # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── server/               # Node.js Backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── config/
│   ├── server.js
│   ├── package.json
│
├── ml-service/           # Python ML Service
│   ├── app.py
│   ├── model.py
│   ├── utils.py
│   ├── requirements.txt
│
├── .gitignore
├── README.md
└── .env.example
```

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

```
git clone https://github.com/KshitizNaik2005/Marketing-AI.git
cd Marketing-AI
```

---

# 🧠 Backend Setup (Node.js)

Go to server folder:

```
cd server
```

Install dependencies:

```
npm install
```

Create `.env` file:

```
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret_key

ML_SERVICE_URL=http://localhost:5001

GEMINI_API_KEY=your_gemini_api_key
```

Run backend:

```
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

# 🌐 Frontend Setup (React + Vite)

Open new terminal:

```
cd client
```

Install dependencies:

```
npm install
```

Create `.env`:

```
VITE_API_URL=http://localhost:5000/api
```

Run frontend:

```
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 🧠 ML Service Setup (Python)

Open new terminal:

```
cd ml-service
```

Install dependencies:

```
pip install -r requirements.txt
```

Run ML service:

```
python app.py
```

ML Service runs at:

```
http://localhost:5001
```

---

# ▶️ Running Full System

You must run **3 services**:

Terminal 1:

```
cd server
npm run dev
```

Terminal 2:

```
cd client
npm run dev
```

Terminal 3:

```
cd ml-service
python app.py
```

---

# 🧪 API Endpoints

## Authentication

```
POST /api/auth/register
POST /api/auth/login
```

## AI Caption

```
POST /api/ai/generate-caption
```

Input:

```
{
  "platform": "Instagram",
  "idea": "New product launch"
}
```

---

## Posts

```
POST /api/posts/create
GET /api/posts/all
```

---

## ML Prediction

```
POST /predict-time
POST /predict-engagement
```

---

# 🔄 Fallback System

If AI or ML fails:

* Caption uses template fallback
* Best time defaults to **18:00**
* Engagement defaults to **70%**
* System never crashes

---

# 🧰 Technologies Used

Frontend:

* React
* Vite
* Axios
* Tailwind CSS
* Lucide Icons

Backend:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

ML:

* Python
* Flask
* NumPy

AI:

* Google Gemini API (optional)

---

# 📊 Future Improvements

* Real-time analytics
* Multi-platform scheduling
* Campaign automation
* Advanced ML models
* Deployment optimization
* Notification system

---

# 🚀 Deployment (Coming Soon)

Recommended platforms:

Frontend:

* Vercel

Backend:

* Render

ML Service:

* Render / Railway

Database:

* MongoDB Atlas

---

# 👨‍💻 Author

**Kshitiz Naik**

GitHub:
https://github.com/KshitizNaik2005

---

# ⭐ Contribution

Feel free to fork this project and improve it.

Pull requests are welcome.

---

# 📜 License

This project is licensed under the MIT License.
