# Hotel Management System

A full-stack web application for hotel management built with **Spring Boot (Java)** on the backend and **React (TypeScript + Vite)** on the frontend.

---

## 🚀 Features
- User authentication & authorization (Spring Security)
- Manage hotels, rooms, and reservations
- REST API backend (Java + Spring Boot)
- Frontend with React, TypeScript, and TailwindCSS
- Database persistence with JPA/Hibernate
- DTO & Entity pattern for clean architecture

---

## 🛠️ Tech Stack

### Backend (Java + Spring Boot)
- Spring Boot
- Spring Security
- JPA / Hibernate
- Maven
- Java 17+

### Frontend (React + TypeScript)
- React 18
- Vite
- TailwindCSS
- ESLint
- TypeScript

---

## 📂 Project Structure

```
project-root/
│
├── backend/                 # Spring Boot application
│   ├── src/main/java/com/phegondev/phegonhotel/
│   │   ├── controller/      # REST controllers
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── entity/          # Database entities
│   │   ├── repository/      # Spring Data repositories
│   │   ├── response/        # Response wrappers
│   │   ├── service/         # Business logic
│   │   └── PhegonHotelApplication.java # Main entry point
│   ├── src/main/resources/  # Configurations & application.properties
│   └── pom.xml              # Maven dependencies
│
├── frontend/                # React + TypeScript app
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/          # Images, icons
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page-level components
│   │   ├── App.tsx          # App root
│   │   └── main.tsx         # Entry point
│   ├── package.json         # Dependencies & scripts
│   └── vite.config.ts       # Vite configuration
│
└── README.md                # Project documentation
```

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/hotel-management-system.git
cd hotel-management-system
```

### 2️⃣ Backend Setup
```bash
cd backend
./mvnw clean install   # build the project
./mvnw spring-boot:run # run the backend
```

- Backend runs on **http://localhost:8080**

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

- Frontend runs on **http://localhost:5173**

---

## 📌 API Endpoints (Examples)

- `POST /api/auth/login` → User login  
- `POST /api/auth/register` → User registration  
- `GET /api/rooms` → List all rooms  
- `POST /api/reservations` → Create reservation  

---

## 🧑‍🤝‍🧑 Contributing
1. Fork the repo  
2. Create a new branch (`feature/your-feature`)  
3. Commit your changes  
4. Open a Pull Request  

---

## 📄 License
This project is licensed under the **MIT License**.
