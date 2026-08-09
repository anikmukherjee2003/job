# Online Recruitment Management System

Online Recruitment Management System is a full-stack recruitment app built with Java Spring Boot, React, Vite, and MongoDB. Users can browse job posts, search by keyword, and create new job listings.

## Tech Stack

- Backend: Java 17, Spring Boot, Spring Web, Spring Data MongoDB, Maven
- Frontend: React, Vite, Axios, Tailwind CSS
- Database: MongoDB

## Project Structure

```text
backend/    Spring Boot REST API
frontend/   React/Vite website
screenshots/ Project screenshots
db.txt      Sample MongoDB data
```

## Run From Scratch

1. Install the required tools:

```bash
java -version
node -v
npm -v
mongod --version
```

You need Java 17 or newer, Node.js with npm, and MongoDB.

2. Start MongoDB.

If MongoDB is installed as a Windows service, start it from the Services app or run:

```powershell
net start MongoDB
```

If you installed MongoDB manually, run `mongod` from a terminal.

3. Start the backend.

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

The backend runs at `http://localhost:8080`.

4. Start the frontend in a second terminal.

```bash
cd frontend
npm install
npm run dev
```

The website runs at `http://localhost:5173`.

5. Optional: seed sample jobs.

Open MongoDB Compass or `mongosh`, connect to `mongodb://localhost:27017`, create/use the `online_recruitment_management_system_db` database, create the `job_posts` collection, and add the sample documents from `db.txt`.

Search works without a manual MongoDB text index. The app searches across job title, company name, description, technologies, and job type.

## API

- `GET /job-posts` - list all job posts
- `GET /job-posts/{text}` - search job posts
- `POST /create-job-post` - create a job post
- `GET /swagger-ui.html` - Swagger UI

## Maintainer

Online Recruitment Management System
