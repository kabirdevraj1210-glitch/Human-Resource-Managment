# Human Resource Management System (HRMS)

A full-stack Human Resource Management System (HRMS) built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). This application helps organizations manage employees, attendance, leave requests, salaries, and authentication from a single platform.

---

## 🚀 Features

- Employee Management (Add, Edit, Delete, View)
- Employee Authentication (Login/Register)
- Attendance Management
- Leave Management
- Salary Management
- Dashboard Overview
- REST API with Express.js
- MongoDB Database Integration
- Responsive React Frontend

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Tools
- Git & GitHub
- VS Code
- Postman

---

## 📂 Project Structure

```
HRMS/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/kabirdevraj1210-glitch/Human-Resource-Managment.git
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/employees | Get all employees |
| POST | /api/employees | Add employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |
| POST | /api/auth/login | User Login |
| POST | /api/auth/register | User Registration |

---

## 📸 Screenshots

Add screenshots of your application here.

---

## 👨‍💻 Author

**Kabir Devraj**

GitHub: https://github.com/kabirdevraj1210-glitch

---

## 📄 License

This project is licensed under the MIT License.

---

⭐ If you like this project, don't forget to star the repository!
