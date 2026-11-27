# Лаборатори №3-4: Authentication, Authorization, JWT, Next.js

```
backend/          Express.js REST API (JSON файл + JWT)   -> http://localhost:3000
course-frontend/  Next.js (App Router) frontend            -> http://localhost:3001
REPORT.md         Лабораторийн тайлангийн загвар
```

## Ажиллуулах

Терминал 1 (backend):
```
cd backend
npm install
node server.js
```
`.env` файл бэлэн орсон (JWT_SECRET санамсаргүй үүсгэсэн). Өөрийн түлхүүрээ тавихыг зөвлөнө. `.env`-ийг Git-д оруулахгүй (`.gitignore`-д бий).

Терминал 2 (frontend):
```
cd course-frontend
npm install
npm run dev
```
Хөтчөөр http://localhost:3001 нээнэ.

## Туршилтын хэрэглэгчид

| username | password | role |
|---|---|---|
| admin | Admin123! | admin |
| teacher1 | Teacher123! | teacher |
| student1 | Student123! | student |

Нууц үг `data/users.json`-д зөвхөн bcrypt hash хэлбэрээр хадгалагдсан.
Шинээр бүртгүүлсэн хэрэглэгч үргэлж `student` эрхтэй болно.

## Эрхийн бодлого (backend дээр хэрэгжсэн)

| Үйлдэл | Admin | Teacher | Student |
|---|---|---|---|
| Student, Course, Department, Teacher, Room жагсаалт/дэлгэрэнгүй, холбоосын GET | ✓ | ✓ | ✓ |
| Student нэмэх, засах (POST, PUT, PATCH) | ✓ | ✓ | — |
| Student устгах | ✓ | — | — |
| Course нэмэх, засах (POST, PUT, PATCH) | ✓ | ✓ | — |
| Course устгах | ✓ | — | — |
| Department, Teacher, Room нэмэх, засах, устгах | ✓ | — | — |

Дүрэм: GET бүгд нэвтэрсэн хэрэглэгчид нээлттэй (мэдээлэл харах). Өгөгдөл өөрчлөх нь эрхээр хязгаарлагдана. Бүтцийг өөрчилдөг Department, Teacher, Room-ыг зөвхөн admin удирдана.

## Postman

1. `POST /auth/login` -> хариунд `token` авна.
2. Бусад хүсэлтийн Headers-д: `Authorization: Bearer <token>`.
3. `POST /auth/register` body: `{"username":"student2","password":"Student123!"}`
4. `GET /auth/me` -> token хүчинтэй эсэхийг шалгана.

## Rendering туршилт (frontend)

| Хуудас | Арга | Тайлбар |
|---|---|---|
| /dashboard, /courses-client | CSR | Хөтөч дээр useEffect-ээр өгөгдөл татна |
| /courses-server | SSR | Хүсэлт бүрт сервер дээр үүснэ, cookie-н token ашиглана |
| /about-courses | SSG | Build үед нэг удаа үүснэ |

Нэвтрэхэд token хоёр газар хадгалагдана: CSR-д зориулж `localStorage`, SSR-д зориулж HttpOnly cookie (`/api/session`). `localStorage` нь XSS-д эмзэг тул бодит системд зөвхөн HttpOnly cookie ашиглах нь зохимжтой.

---

# Лаборатори №5-6: State, Performance, Lazy Loading

Шинэ хуудсууд: `/courses`, `/students`, `/reports`, `/cache-demo`, `/perf-a` (өмнө), `/perf-b` (дараа).
Production хэмжилт: `cd course-frontend && npm run build && npm run start`.
Тайлангийн загвар: `REPORT-05-06.md`.
Анхаар: `public/images/course.jpg` нь жишиг зураг; өөрийнхөөрөө солиж болно.
