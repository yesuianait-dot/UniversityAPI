# Лаборатори №3-4 тайлан

**Оюутан:** ........  **Анги:** ........  **Огноо:** ........

## 1. Зорилго, ашигласан технологи
- Backend: Node.js, Express 5, JSON файл (`data/*.json`)
- Authentication: bcryptjs, jsonwebtoken, dotenv, cors
- Frontend: Next.js 16 (App Router), React 19, JavaScript
- Туршилт: Postman, веб хөтөч

## 2. Төслийн бүтэц
```
backend/
  server.js
  controllers/  auth-controller.js, student-controller.js
  routes/       auth, student, course, department, teacher, room
  middleware/   auth.js (authenticateToken), authorize.js (authorizeRoles)
  utils/store.js
  data/         users, students, courses, departments, teachers, rooms (.json)
course-frontend/
  app/login, app/register, app/dashboard (+ courses/[id])
  app/courses-client (CSR), app/courses-server (SSR), app/about-courses (SSG)
  app/api/session/route.js  (HttpOnly cookie)
  lib/api.js, lib/useAuth.js
```

## 3. Authentication, Authorization-ийн хэрэгжилт
- **Register:** username давхцлыг шалгана (409), хоосон утга болон 8-аас богино нууц үгийг татгалзана (400), `bcrypt.hash` хийнэ, ID өгнө, `users.json`-д хадгална. Хариунд зөвхөн `id, username, role` буцна. Хүсэлтийн `role`-ийг үл тоож, үргэлж `student` тавина.
- **Login:** хэрэглэгч олдохгүй болон нууц үг буруу тохиолдолд ижил `401` мессеж буцаана. Ингэснээр username байгаа эсэхийг гаднаас таах боломжгүй. Зөв бол `jwt.sign` ашиглан token үүсгэнэ.
- **authenticateToken:** `Authorization: Bearer ...` header-ийг шалгаж, `jwt.verify` хийнэ. Алдаатай бол 401.
- **authorizeRoles(...roles):** `req.user.role` зөвшөөрөгдсөн жагсаалтад байхгүй бол 403.

## 4. JWT payload
```json
{ "sub": "3", "username": "student1", "role": "student", "iat": ..., "exp": ... }
```
Token нь `JWT_EXPIRES_IN` (1h) дараа хүчингүй болно. Нууц түлхүүр зөвхөн backend-ийн `.env`-д байна.

## 5. Тестийн үр дүн (Postman screenshot хавсаргана)

| Туршилт | Хүлээгдэх | Бодит |
|---|---|---|
| Token-гүйгээр `GET /students` | 401 | 401 |
| Хүчингүй token | 401 | 401 |
| Хугацаа дууссан token | 401 | 401 |
| Student: `POST /departments` | 403 | 403 |
| Teacher: `POST /departments` | 403 | 403 |
| Admin: `POST /departments` | 201 | 201 |
| Student: `GET /courses` | 200 | 200 |
| Teacher: `POST /courses` | 201 | 201 |
| Teacher: `DELETE /courses/:id` | 403 | 403 |
| Admin: `DELETE /courses/:id` | 204 | 204 |
| Student: `POST /students` | 403 | 403 |
| Давхар username бүртгэх | 409 | 409 |
| Register-ийн хариунд passwordHash | байхгүй | байхгүй |
| Register дээр `"role":"admin"` илгээх | role=student | role=student |

## 6. Next.js CRUD интерфейс (screenshot хавсаргана)
- Login, Dashboard (admin эрхээр), Dashboard (student эрхээр, товчнууд нуугдсан), Course нэмэх/засах, Course дэлгэрэнгүй.

## 7. Хариулах асуултууд

**401 ба 403-ын ялгаа.**
401 Unauthorized нь "чи хэн бэ гэдэг нь тогтоогдсонгүй" гэсэн үг: token байхгүй, буруу эсвэл хугацаа дууссан. Шийдэл нь дахин нэвтрэх. 403 Forbidden нь "чи хэн бэ гэдэг нь мэдэгдэж байна, гэхдээ энэ үйлдлийг хийх эрх байхгүй" гэсэн үг. Жишээ нь student хэрэглэгч Department нэмэх. Дахин нэвтэрсэн ч өөрчлөгдөхгүй.

**Хэрэглэгч бүрт өөр харагдах Dashboard-ийг SSG-ээр үүсгэх нь яагаад тохиромжгүй вэ?**
SSG хуудсыг build хийх үед нэг удаа, нэвтэрсэн хэрэглэгчгүйгээр үүсгэдэг. Тиймээс тэр үед хэн нэвтрэхийг мэдэхгүй, хэрэглэгчийн token-гүй тул нэвтрэлт шаардсан API-г дуудаж ч чадахгүй. Нэг HTML бүх хэрэглэгчид ижил очдог тул хувийн мэдээлэл (жишээ нь тухайн хэрэглэгчийн хичээл, эрх) орвол бусад хүмүүст ил гарах эрсдэлтэй. Мөн өгөгдөл өөрчлөгдөх бүрд (хичээл нэмэх, устгах) хуудас хуучирч, дахин build хийх хүртэл шинэчлэгдэхгүй. Иймээс хувийн, байнга өөрчлөгддөг Dashboard-д SSR (хүсэлт бүрт cookie-оор) эсвэл CSR тохиромжтой, SSG нь зөвхөн нийтийн, ховор өөрчлөгддөг мэдээлэлд тохирно.

**CSR, SSR, SSG-ийн харьцуулалт.** Network таб болон Page Source дээр ажигласныг энд бичнэ:

| | CSR | SSR | SSG |
|---|---|---|---|
| Өгөгдөл хэзээ үүсэх | Хөтөч дээр JS ажиллахад | Хүсэлт бүрт сервер дээр | Build үед |
| Эхний HTML-д жагсаалт | Байхгүй | Байгаа | Байгаа (статик) |
| Нэвтрэлт | localStorage token | HttpOnly cookie | Боломжгүй (нийтийн) |
| Цаг (хуудсанд харагдах) | Хөтчийн цаг | Хүсэлт бүр өөр | Build-ийн цаг, тогтмол |

## 8. Тулгарсан асуудал, шийдэл, дүгнэлт
- CORS: Frontend (3001) нь backend (3000) руу браузераас хандах тул `cors` нэмсэн.
- SSR хуудас token-г localStorage-оос уншиж чадахгүй тул login-ий дараа HttpOnly cookie тавьдаг `/api/session` route нэмсэн.
- ........


