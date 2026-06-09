# 💰 FinGenius AI – Personal Finance Assistant

FinGenius AI is a full-stack AI-powered personal finance management application built with the MERN stack. It helps users track income and expenses, visualize spending patterns, scan receipts using AI, and receive personalized financial insights through a Gemini-powered chatbot.

---

## 🚀 Features

### 🔐 Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes

### 💵 Finance Management

* Add Income Sources
* Add Expenses
* Categorize Transactions
* Track Monthly Income and Spending
* Financial Dashboard

### 📊 Analytics

* Expense Breakdown
* Income vs Expense Analysis
* Interactive Charts and Visualizations
* Spending Trends

### 🤖 AI Assistant

* Personalized Financial Advice
* Spending Pattern Analysis
* Budget Recommendations
* Context-Aware Financial Chat

### 🧾 AI Receipt Scanner

* Upload Receipt Images
* Extract Amount, Date, Store Name, and Category
* Automatically Generate Expense Entries

### 🐳 Docker Support

* Frontend Container
* Backend Container
* MongoDB Container
* Docker Compose Setup

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Axios
* React Router
* Recharts

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

### AI

* Google Gemini API

### DevOps

* Docker
* Docker Compose

---

## 📁 Project Structure

```text
ai-finance-app/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── Dockerfile
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

---

## 🐳 Running with Docker

### Build and Start

```bash
docker compose up --build
```

### Access Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

MongoDB:

```text
mongodb://localhost:27017
```

### Stop Containers

```bash
docker compose down
```

---

## 💻 Running Locally

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📸 AI Receipt Processing Workflow

1. Upload a receipt image.
2. Gemini AI analyzes the receipt.
3. Extracts:

   * Store Name
   * Amount
   * Category
   * Date
4. Automatically creates an expense entry.

---

## 🤖 AI Financial Assistant

The AI assistant can:

* Analyze spending habits
* Suggest savings opportunities
* Answer finance-related questions
* Provide personalized recommendations based on transaction history

---

## 🔒 Security

* JWT Authentication
* Password Hashing
* Protected API Routes
* Environment Variable Protection

---

## 🌟 Future Improvements

* Budget Planning
* Recurring Transactions
* Financial Goals Tracking
* Email Notifications
* Multi-Currency Support
* Investment Tracking
* AI Budget Forecasting

---

## 📌 Author

**Kaushik Baruah**

Built as a portfolio project to demonstrate:

* MERN Stack Development
* REST API Design
* MongoDB Integration
* Docker Containerization
* AI Integration with Gemini
* Full-Stack Application Development

---

