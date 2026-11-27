# Lab 7 — Middleware, CORS, Swagger/OpenAPI

Backend: `backend/` (Express 5, JSON файл + JWT). Endpoint-ууд `/api` угтваргүй (`/courses`, `/auth/login`).
Course талбарууд: `code`, `name`, `credits` (лабын `title`/`credit`-тэй тохирно).

| Даалгавар | Файл |
|---|---|
| 1 Logger | `middleware/logger.js`, `server.js` |
| 2 Auth / Authorize | `middleware/auth.js`, `middleware/authorize.js`, `routes/*-route.js` |
| 3 Validation | `middleware/validateCourse.js` (POST, PUT: `validateCourse`; PATCH: `validateCoursePatch`) |
| 4 Error handler + 404 | `middleware/errorHandler.js`, `server.js`, `GET /demo-error` |
| 5 CORS | `server.js` (`FRONTEND_ORIGIN` — таслалаар олон origin) |
| 6 Дараалал | `server.js`: cors → json → logger → routes → /api-docs → 404 → errorHandler |
| 7-8 Swagger | `swagger/openapi.yaml`, `http://localhost:3000/api-docs` |

## Туршилтын үр дүн (curl-ээр баталгаажсан)
| Туршилт | Үр дүн |
|---|---|
| Token-гүй GET /courses | 401 |
| Хугацаа дууссан / буруу token | 401 |
| Student POST /courses | 403 |
| Student, Teacher DELETE /courses/:id | 403 |
| Admin DELETE /courses/:id | 204 |
| Teacher POST /departments | 403 |
| POST: code="", name="", credits=-2 | 400 + errors[] |
| Эвдэрхий JSON | 400 |
| Teacher POST зөв өгөгдөл | 201 |
| GET /demo-error | 500 |
| GET /nope | 404 |
| CORS preflight (localhost:3001) | 204, зөвшөөрсөн header-үүдтэй |
| CORS (өөр origin) | Access-Control-Allow-Origin header ирэхгүй |
