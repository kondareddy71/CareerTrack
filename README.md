# 🚀 CareerTrack – Smart Job Application & Placement Management System

\<p align="center">
&#x20; \<strong>A Java Full Stack Web Application for Smarter Job Searching and Career Management\</strong>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Java-21-orange?logo=openjdk](https://img.shields.io/badge/Java-21-orange?logo=openjdk)" />
&#x20; \<img src="[https://img.shields.io/badge/Spring%20Boot-Backend-brightgreen?logo=springboot](https://img.shields.io/badge/Spring%20Boot-Backend-brightgreen?logo=springboot)" />
&#x20; \<img src="[https://img.shields.io/badge/React-Frontend-blue?logo=react](https://img.shields.io/badge/React-Frontend-blue?logo=react)" />
&#x20; \<img src="[https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)" />
&#x20; \<img src="[https://img.shields.io/badge/Status-Completed-success](https://img.shields.io/badge/Status-Completed-success)" />
\</p>

## 🌟 About the Project

**CareerTrack** is a full-stack web application developed to simplify job application management and help candidates make better career decisions.

The application provides a centralized platform where candidates can register their profiles, explore available job opportunities, compare their technical skills with job requirements, apply for suitable positions and track their application progress.

It combines a **Spring Boot REST API backend**, a **React.js frontend**, and a **PostgreSQL database** to deliver an integrated job management experience.

## 🎯 Project Objectives

- Simplify candidate profile and job application management.
- Help candidates identify suitable job opportunities.
- Calculate skill compatibility between candidates and job requirements.
- Provide transparent application status tracking.
- Demonstrate practical Java Full Stack development skills.

## ✨ Key Features

### 👤 Candidate Management

- Register candidate profiles with personal and educational details.
- Store technical skills and qualifications.
- Retrieve candidate information through REST APIs.

### 💼 Job Management

- Add and manage job opportunities.
- Store company, location, salary and required skills.
- Display available jobs through an interactive interface.

### 🎯 Smart Skill Matching

- Compare candidate skills with job-required skills.
- Calculate skill compatibility as a percentage.
- Help candidates identify relevant job opportunities.

### 📩 Job Application Management

- Apply for available job positions.
- Prevent duplicate applications for the same job.
- Maintain application history for each candidate.

### 📊 Application Tracking

- Track application statuses:
  - 🟡 APPLIED
  - 🔵 SHORTLISTED
  - 🔴 REJECTED
  - 🟢 SELECTED
- Update and view application progress.
- Display application summaries.

### 🖥️ Interactive Dashboard

- View available job and candidate counts.
- Manage candidate profiles and job listings.
- Access application history and skill matching results.

## 🛠️ Technology Stack

| Layer                | Technologies              |
| -------------------- | ------------------------- |
| Programming Language | Java 21                   |
| Backend Framework    | Spring Boot               |
| ORM                  | Hibernate                 |
| Persistence          | Spring Data JPA           |
| API Architecture     | REST APIs                 |
| Frontend             | React.js                  |
| Languages            | JavaScript, HTML5, CSS3   |
| API Integration      | Axios                     |
| Database             | PostgreSQL                |
| Build Tool           | Maven                     |
| Development Tools    | Eclipse, VS Code, pgAdmin |

## 🏗️ System Architecture

```text
        👤 Candidate / User
                 |
                 v
       ⚛️ React.js Frontend
                 |
              Axios
                 |
                 v
       ☕ Spring Boot Backend
                 |
        REST API Controllers
                 |
          Service Layer
                 |
        Spring Data JPA
                 |
                 v
          🐘 PostgreSQL
```

## 📁 Project Structure

```text
CareerTrack/
│
├── careertrack/                 # Spring Boot Backend
│   ├── src/main/java/
│   │   └── careertrack/
│   │       ├── config/
│   │       ├── controller/
│   │       ├── entity/
│   │       ├── exception/
│   │       ├── matching/
│   │       ├── repository/
│   │       └── service/
│   │
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── frontend/                    # React Frontend
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure the following are installed:

- Java JDK 21
- PostgreSQL 16
- Node.js and npm
- Maven
- Eclipse IDE or VS Code

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/kondareddy71/CareerTrack.git
cd CareerTrack
```

### 2️⃣ Configure PostgreSQL

Create a database:

```sql
CREATE DATABASE careertrack_db;
```

Configure your database connection in:

`careertrack/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/careertrack_db
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=8080
```

Set the `DB_PASSWORD` environment variable to your PostgreSQL password before starting the backend.

### 3️⃣ Run the Backend

```bash
cd careertrack
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

### 4️⃣ Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint                                    | Purpose                   |
| ------ | ------------------------------------------- | ------------------------- |
| GET    | `/api/candidates`                           | Get all candidates        |
| POST   | `/api/candidates`                           | Register candidate        |
| GET    | `/api/jobs`                                 | Get all jobs              |
| POST   | `/api/jobs`                                 | Add a job                 |
| GET    | `/api/matching/{candidateId}/{jobId}`       | Calculate skill match     |
| POST   | `/api/applications/apply`                   | Apply for a job           |
| GET    | `/api/applications/candidate/{candidateId}` | View application history  |
| PUT    | `/api/applications/{id}/status`             | Update application status |

## 🧠 Concepts Implemented

- Object-Oriented Programming (OOP)
- Layered architecture
- Dependency Injection
- RESTful web services
- CRUD operations
- Entity relationships
- Spring Data JPA and Hibernate
- Database integration
- Exception handling and validation
- React Hooks (`useState`, `useEffect`)
- Frontend and backend integration
- Business logic implementation

## 🔮 Future Enhancements

- 🔐 User authentication and role-based authorization
- 📧 Email notifications for application status changes
- 🔍 Advanced job search and filtering
- 📄 Resume upload and management
- 📈 Advanced analytics and reporting
- ☁️ Cloud deployment

## 👨‍💻 Developer

**Palakonda Reddy**

🎓 B.Tech – Computer Science and Engineering (2026)

💻 Java Full Stack Developer

🛠️ Skills: Java | Spring Boot | Hibernate | SQL | React.js | JavaScript | PostgreSQL

## 🔗 Project Repository

🌐 **GitHub:** [https://github.com/kondareddy71/CareerTrack](https://github.com/kondareddy71/CareerTrack)

---

\<p align="center">   ⭐ If you find this project interesting, consider giving the repository a star! \</p>

\<p align="center">   \<strong>Built with ❤️ using Java Full Stack Technologies\</strong> \</p>
