# 💰 Finance Dashboard

## 📌 Overview

This project is a simple and interactive finance dashboard built using React. It allows users to track income, expenses, and overall balance in a clear and visual way. The focus of this project is on clean UI design, structured components, and effective state management.

---

## 🚀 Features

### 📊 Dashboard

* Displays total balance, income, and expenses
* Line chart to visualize spending trends over time
* Pie chart for category-wise spending breakdown

### 💳 Transactions

* View all transactions with date, amount, category, and type
* Add new transactions (Admin role only)
* Search transactions by category
* Filter transactions based on type (income or expense)

### 🔐 Role-Based UI

* Viewer: Can only view data
* Admin: Can add transactions

### 📈 Insights

* Summary of total income, expenses, and balance
* Helps understand financial activity quickly

---

## 🛠️ Tech Stack

* React (Vite)
* Tailwind CSS
* Zustand (State Management)
* Recharts (Charts)

---

## ⚙️ How to Run

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open in browser:

```
http://localhost:5173
```

---

## 📁 Project Structure

```
src/
 ├── pages/
 │     └── Dashboard.jsx
 ├── store.js
 ├── App.jsx
 ├── main.jsx
```

---

## 🎯 Approach

The application is built using a component-based structure to keep the code organized and reusable. Zustand is used for managing global state in a simple way without adding unnecessary complexity. Tailwind CSS helps in building a clean and responsive interface quickly.

Mock data is used to simulate real financial transactions, as the focus of this assignment is frontend functionality rather than backend integration.

---

## ✨ Highlights

* Clean and responsive UI
* Interactive charts for better data understanding
* Real-time updates when adding transactions
* Simple and intuitive user experience

---

## 🔮 Future Improvements

* Backend integration for persistent data
* Authentication system
* Export transactions (CSV/JSON)
* Dark mode support

---

## 👨‍💻 Author

Ajay Akash
