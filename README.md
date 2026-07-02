# 🚇 Metro Ticket Booking System

A full-stack Metro Ticket Booking System developed using Spring Boot, React, and MySQL. 
The application allows users to register, log in, book metro tickets, make payments, and generate QR-code-based tickets. 
Administrators can manage stations, routes, metro schedules, and user complaints.

## 📌 Features

### User Features
- User Registration and Login
- JWT-based Authentication & Authorization
- View Metro Routes and Stations
- Fare Calculation
- Ticket Booking
- Online Payment Integration
- QR Code Generation for Tickets
- View Booking History
- Raise Complaints

### Admin Features
- Manage Stations
- Manage Routes
- Manage Metro Schedules
- View User Complaints
- Monitor Ticket Bookings

---

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA (Hibernate)
- JWT Authentication
- MySQL
- Maven

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios

### Database
- MySQL

### Tools Used
- IntelliJ IDEA
- Visual Studio Code
- Git & GitHub
- Postman

---

## 📂 Project Structure

```text
MetroProjectJava
│
├── Metro_ticket_backend
│   ├── src
│   ├── pom.xml
│   └── ...
│
└── metro-ticket-frontend
    ├── src
    ├── package.json
    └── ...


⚙️ Installation & Setup
Clone the Repository

git clone https://github.com/muskanmulla123/MetroProjectJava.git

Backend Setup
cd Metro_ticket_backend

Configure MySQL database in:
application.properties

Run the application:
mvn spring-boot:run

mvn spring-boot:run

Backend runs on:
http://localhost:8080

Frontend Setup
cd metro-ticket-frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173

🗄️ Database Schema

Main Tables:

Users
Stations
Routes
Metros
Tickets
Payments

🔒 Authentication

The application uses:

JWT (JSON Web Tokens)
BCrypt Password Encryption
Role-Based Authorization (Admin/User)

📸 Screenshots

🚀 Future Enhancements
Ticket Cancellation
Email Notifications
Live Metro Tracking
Mobile Application
Digital Wallet Integration


👩‍💻 Author
Muskan Khan
MSc Computer Science
PG-DAC (CDAC Pune)
Java Full Stack Developer

GitHub:
https://github.com/muskanmulla123

















