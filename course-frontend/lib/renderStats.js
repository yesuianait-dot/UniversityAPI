// Дасгал 5: CourseItem хэдэн удаа render хийснийг тоолох энгийн тоолуур.
// Анхаар: dev горимд React StrictMode render-ийг 2 удаа дууддаг тул тоо 2 дахин их гарна.
export const renderStats = { courseItem: 0 };

export function countRender(name) {
  renderStats.courseItem += 1;
  console.log("Render:", name);
}

export function resetRenderStats() {
  renderStats.courseItem = 0;
}
