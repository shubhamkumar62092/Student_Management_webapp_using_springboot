# Student CRUD App — Spring Boot 4 + MySQL

Full-stack Student Management app — Add, View, Update, Delete students.

**Stack:** Spring Boot 4.1.1 (Java 21) + Spring Data JPA + MySQL (backend) | HTML/CSS/JS (frontend, served as static files)

## 1. Prerequisites

- Java 21+ (JDK 21 or newer)
- Maven 3.9+ (Spring Boot 4 needs a fairly recent Maven)
- MySQL Server running locally (or remotely)

## 2. Create the Database

```sql
CREATE DATABASE student_d;
```
(You can skip this — `createDatabaseIfNotExist=true` in the config will create it automatically on first run, as long as your MySQL user has permission.)

## 3. Configure your MySQL credentials

Open `src/main/resources/application.properties` and update:

```properties
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

Hibernate will auto-create the `students` table on startup (`ddl-auto=update`) — no manual schema needed.

## 4. Run the app

```bash
mvn spring-boot:run
```

Then open your browser at:
```
http://localhost:8080
```

The frontend (in `src/main/resources/static`) is served directly by Spring Boot, so no separate frontend server or CORS setup is needed for local use.

## 5. Build a JAR (for deployment)

```bash
mvn clean package
java -jar target/student-crud-1.0.0.jar
```

## API Endpoints

| Method | Route              | Description       |
|--------|---------------------|--------------------|
| GET    | /api/students        | Get all students    |
| GET    | /api/students/{id}    | Get one student      |
| POST   | /api/students         | Add a new student     |
| PUT    | /api/students/{id}     | Update a student       |
| DELETE | /api/students/{id}     | Delete a student       |

**Sample POST body:**
```json
{
  "name": "Rahul Singh",
  "rollNo": "S201",
  "course": "AI & ML",
  "email": "rahul@example.com"
}
```

Notes:
- `rollNo` must be unique — a duplicate returns `409 Conflict`.
- `name` and `rollNo` are required (`400 Bad Request` if missing).

## Project Structure

```
student-crud-springboot/
├── pom.xml
└── src/main/
    ├── java/com/example/studentcrud/
    │   ├── StudentCrudApplication.java   # main() entry point
    │   ├── model/Student.java             # JPA entity -> "students" table
    │   ├── repository/StudentRepository.java  # Spring Data JPA interface
    │   ├── controller/StudentController.java  # REST endpoints
    │   └── config/CorsConfig.java          # CORS rules (for separate frontend hosting)
    └── resources/
        ├── application.properties          # MySQL connection config
        └── static/                         # frontend (index.html, style.css, script.js)
```

