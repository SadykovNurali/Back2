# Assignment 2: Personal Portfolio Management System

**Name:** Nurali Sadykov  
**Group:** SE-2509

## Objective
A backend REST API built with Node.js and Express for managing portfolio profiles and skills, using MVC architecture, modular routing, middleware and error handling.

## Setup
```bash
npm install
npm start
```
The server runs on http://localhost:3000.

## Project structure
- `app.js`: server setup and middleware registration
- `models/`: in-memory data (arrays)
- `controllers/`: request processing and responses
- `routes/`: endpoints defined with `express.Router()`
- `middleware/`: logging, validation, error handling

## API endpoints
| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| GET | /api/profiles | All profiles | 200 | 500 |
| GET | /api/profiles/:id | One profile | 200 | 400, 404 |
| POST | /api/profiles | Create a profile | 201 | 400 |
| PUT | /api/profiles/:id | Update a profile | 200 | 400, 404 |
| DELETE | /api/profiles/:id | Delete a profile | 200 | 400, 404 |

`/api/skills` supports the same five operations.

Profile body:
```json
{ "name": "Nurali Sadykov", "email": "Nur@example.com", "title": "Developer", "biography": "About me" }
```
Skill body:
```json
{ "name": "Express.js", "level": "Beginner" }
```

## Implementation steps
1. **Project setup:** created the project with `npm init -y` and installed Express.
2. **Server:** configured port 3000 and `express.json()`.
3. **MVC:** split the code into models, controllers and routes.
4. **Routing:** created separate routers for profiles and skills.
5. **CRUD:** implemented create, read, update and delete.
6. **Middleware and errors:** added logging, validation, 404 and a centralized error handler.
7. **Testing:** tested valid and invalid requests in Postman.

## Postman screenshots

### 1. Server start (terminal)
![Server start (terminal)](screenshots/server-start.png)

### 2. GET all profiles (200)
![GET all profiles (200)](screenshots/get-all.png)

### 3. GET profile by ID (200)
![GET profile by ID (200)](screenshots/get-one.png)

### 4. POST profile (201)
![POST profile (201)](screenshots/post.png)

### 5. PUT profile (200)
![PUT profile (200)](screenshots/put.png)

### 6. DELETE profile (200)
![DELETE profile (200)](screenshots/delete.png)

### 7. POST with missing fields (400)
![POST with missing fields (400)](screenshots/missing-fields.png)

### 8. POST with malformed JSON (400)
![POST with malformed JSON (400)](screenshots/bad-json.png)

### 9. GET nonexistent profile (404)
![GET nonexistent profile (404)](screenshots/profile-404.png)

### 10. Unknown route (404)
![Unknown route (404)](screenshots/route-404.png)

### 11. GET all skills (200)
![GET all skills (200)](screenshots/skills-get.png)

### 12. GET skill by ID (200)
![GET skill by ID (200)](screenshots/skill-get-one.png)

### 13. POST skill (201)
![POST skill (201)](screenshots/skill-post.png)

### 14. PUT skill (200)
![PUT skill (200)](screenshots/skill-put.png)

### 15. DELETE skill (200)
![DELETE skill (200)](screenshots/skill-delete.png)

## Summary and reflection
I started by creating the project with npm init -y and installing Express. Then I built the application step by step: first the basic server on port 3000 with express.json(), then the models that store data in arrays, the controllers, and separate routers for profiles and skills using express.Router(). After that I added middleware for request logging and validation, a 404 handler for unknown routes, and a centralized error handler. Finally, I tested valid and invalid requests in Postman and added screenshots to the README.
Through this work I learned how MVC separates routing, application logic and data management, what middleware is and why its order matters, why req.body needs express.json() for JSON requests, why validation must be done on the server, and how to use status codes such as 200, 201, 400, 404 and 500.
