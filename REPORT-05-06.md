# Лаборатори №5-6 тайлан

**Оюутан:** ........  **Анги:** ........  **Огноо:** ........

## 1. Хэрэгжүүлсэн зүйл

| Шаардлага | Хаана |
|---|---|
| Dashboard, Courses, Students, Reports хуудас | `app/(site)/dashboard`, `courses`, `students`, `reports` |
| Header, Sidebar, давтагдах UI | `components/Header.js`, `Sidebar.js`, `NavLinks.js`, `UserInfo.js` |
| Server Component (SSR, cookie-ийн token-оор) | `courses-server`, `cache-demo` |
| Client Component | `Welcome`, `CourseSearch`, `CourseSelector` |
| useState: хайлт, сонголт, loading/error | `CourseSearch`, `CourseSelector`, `courses/page.js` |
| useContext: user, role | `context/UserContext.js`, `app/providers.js`, `UserInfo`, `CourseActions` |
| React.memo / useMemo / useCallback | `CourseItem`, `CourseSearch`, `perf-b` |
| fetch caching (no-store, revalidate) | `cache-demo/page.js` |
| next/image | `CourseBanner` (A хувилбарт `CourseBannerPlain` - энгийн img) |
| Lazy loading | `ReportPanel` (React.lazy), `DynamicReportPanel`, `DynamicChartPanel`, `students/page.js` (next/dynamic) |
| A/B туршилт | `/perf-a` (өмнө), `/perf-b` (дараа) |

Өөрчлөөгүй: `authenticateToken`, `authorizeRoles`, JWT, Express endpoint-ууд.
Нэмсэн цорын ганц backend өөрчлөлт: `server.js`-д хүсэлтийн лог (кеш ажиллаж байгааг backend талаас тоолоход).

## 2. Хэмжилт (бодит утгаар бөглө)

Production горим: `npm run build && npm run start`. Dev болон production-ыг хольж харьцуулахгүй.
A = `/perf-a`, B = `/perf-b`. Хэмжилт бүрийг 2-3 удаа давтаж, дундажийг бич.

| Үзүүлэлт | Өмнө (A) | Дараа (B) | Тайлбар |
|---|---|---|---|
| Анхны JS татсан хэмжээг (KB) | | | DevTools → Network → JS, Disable cache |
| API хүсэлтийн тоо | | | Network → Fetch/XHR эсвэл backend лог |
| Хуудасны анхны ачааллын хугацаа (сек) | | | Network → Finish / Lighthouse LCP |
| CourseItem render-ийн тоо | | | Counter-ыг 5 дар, "Render тоог харах" |
| Тайлан нээхэд татсан JS (KB) | | | A: 0 (аль хэдийн татагдсан), B: шинэ chunk |
| Зургийн хэмжээ (KB) | | | img vs next/image (`_next/image` хариу) |
| Lighthouse Performance оноо | | | Incognito, production |

Render тоог хэмжих алхам: `/perf-a` эсвэл `/perf-b` нээж "Тэглэх" дар -> "300 мөр болгох" -> "Тэглэх" -> Counter-ыг 5 удаа дар -> "Render тоог харах".
Dev горимд StrictMode render-ийг 2 дахин дууддаг тул тоог production дээр аваарай.

## 3. Тайлбар (өөрийн үгээр засаж бичнэ)

- **Яагаад бүх хуудсанд `'use client'` хэрэггүй вэ?** Server Component-ийн код хөтөч рүү JS болж очдоггүй, өгөгдлийг сервер дээр татдаг. `'use client'`-ийг зөвхөн state, event handler, browser API хэрэглэдэг хэсэгт тавьвал bundle багасна.
- **React.memo:** prop өөрчлөгдөөгүй үед хүүхэд компонентыг дахин render хийхээс сэргийлнэ.
- **useMemo:** үнэтэй тооцооллын (шүүлт) үр дүнг dependency өөрчлөгдөх хүртэл хадгална.
- **useCallback:** function-ий reference-ийг тогтвортой байлгана. Үгүй бол render бүрд шинэ function үүсч React.memo-г хүчингүй болгоно.
- **no-store vs revalidate:** байнга өөрчлөгддөг, хэрэглэгч бүрт өөр өгөгдөл (courses, тайлан) -> `no-store`. Бага өөрчлөгддөг лавлах мэдээлэл (departments) -> `revalidate`.
- **React.lazy vs next/dynamic:** `next/dynamic` нь Next-ийн loading option, SSR-ийг (`ssr: false`) тохируулах боломжтой. `React.lazy` нь Suspense шаарддаг цэвэр React арга.
- **UI-д товч нуух нь Authorization биш:** `CourseActions` доторх "DELETE/POST оролдох" товч нь student эрхээр 403 буцаахыг харуулдаг, ө.х. хамгаалалт backend-д байна.

## 4. Дүгнэлт

........
