# Student CRUD App — Spring Boot 4 + MySQL

Full-stack Student Management app — Add, View, Update, Delete students.

**Stack:** Spring Boot 4.1.1 (Java 21) + Spring Data JPA + MySQL (backend) | HTML/CSS/JS (frontend, served as static files)

## 1. Prerequisites

- Java 21+ (JDK 21 or newer)
- Maven 3.9+ (Spring Boot 4 needs a fairly recent Maven)
- MySQL Server running locally (or remotely)

## 2. Create the Database

```sql
CREATE DATABASE student_db;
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

## Deploying Frontend & Backend Separately

If later you want the frontend on Vercel/Netlify and this backend elsewhere (Railway, Render, EC2, etc.):

1. Move `static/*` files out to their own frontend project/host.
2. In `script.js`, change `API_URL` from `/api/students` to your backend's full URL, e.g. `https://your-backend.onrender.com/api/students`.
3. In `CorsConfig.java`, replace the `allowedOrigins(...)` list with your actual frontend domain (e.g. `https://your-app.vercel.app`).

## Note

This was built and code-reviewed in a sandbox without Maven Central / MySQL access, so the full `mvn spring-boot:run` cycle wasn't executed end-to-end here — the code follows standard Spring Boot 4 + Spring Data JPA conventions (Jakarta EE 11 namespace, which the entity/controller already use) and should run as-is once you have Maven and MySQL available. If you hit any errors when running it locally, paste them here and I'll help debug.

Spring Boot 4 keeps Java 17 as its minimum, so Java 21 works fine — you're just on a newer JDK than the floor requires.
