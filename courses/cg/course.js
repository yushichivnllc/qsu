/*
 * Khóa học 06 · Đồ họa máy tính
 *
 * Thư mục này chứa toàn bộ khóa học:
 *   course.js  – giới thiệu khóa học, học phần, chủ đề và cấu hình (file này)
 *   facts.tsv  – dữ liệu biên soạn; chế độ Học đọc trực tiếp file này
 *   ques.md    – ngân hàng sinh ra từ facts.tsv; dùng cho Flashcard và Trắc nghiệm
 */
(function register(course) {
  if (typeof module === 'object' && module.exports) module.exports = course;
  else (window.ONPHONG_COURSES = window.ONPHONG_COURSES || []).push(course);
}({
  id: 'cg',
  number: '06',
  name: 'Đồ họa máy tính',
  short: 'Đồ họa máy tính',
  tag: 'ĐỒ HỌA MÁY TÍNH',

  // Giới thiệu khóa học
  kicker: 'ĐỒ HỌA MÁY TÍNH · 2026',
  summary: 'Từ pixel, màu sắc, thuật toán vẽ và xén hình 2D đến phép chiếu 3D, đường cong, khử mặt khuất, chiếu sáng, đường ống GPU và ray tracing.',
  outcomes: [
    'Giải thích ảnh raster, ảnh vector, độ sâu màu, framebuffer và các mô hình màu RGB, CMYK, HSV.',
    'Chạy từng bước thuật toán DDA, Bresenham, tô vùng và xén hình Cohen–Sutherland, Liang–Barsky, Sutherland–Hodgman.',
    'Lập và ghép ma trận biến đổi 2D, 3D trong tọa độ thuần nhất; phân biệt phép chiếu trực giao và phối cảnh.',
    'Mô tả đường cong Bézier, B-spline, lưới tam giác và so sánh Z-buffer, Painter, cây BSP, ray casting.',
    'Phân biệt mô hình chiếu sáng với cách tô bóng; giải thích vertex shader, fragment shader, texture và ray tracing.'
  ],

  // Dữ liệu
  facts: 'courses/cg/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation', 'code'],
  bank: 'courses/cg/ques.md',
  questionCount: 3000,
  anchorCount: 100,
  formsPerAnchor: 30,
  typeCount: 600,
  moduleCounts: { cg1: 1500, cg2: 1500 },
  difficultyCounts: { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 },
  questionsPerTopic: 300,
  minExplanationLength: 160,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 100 ý nền × 30 biến thể, dùng để luyện tập. Ký hiệu, quy ước vectơ và tên thuật toán có thể khác giữa các trường; hãy đối chiếu giáo trình của bạn trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'HỌC PHẦN 1 + 2', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 100 ý nền', topicSubtitle: '10 chủ đề · 3.000 biến thể có giải thích' },

  modules: [
    { id: 'cg1', short: 'Học phần 1', name: 'Ảnh số, màu sắc và đồ họa 2D', tag: 'ĐỒ HỌA MÁY TÍNH · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'cg2', short: 'Học phần 2', name: 'Đồ họa 3D, chiếu sáng và GPU', tag: 'ĐỒ HỌA MÁY TÍNH · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'cg-01', module: 'cg1', lesson: 1, hours: null, title: 'Tổng quan và ảnh số', short: 'Tổng quan & ảnh số', reference: 'ACM/IEEE-CS/AAAI CS2023 — Graphics and Interactive Techniques; W3C — PNG Specification; Marschner & Shirley, Fundamentals of Computer Graphics (Raster Images).' },
    { id: 'cg-02', module: 'cg1', lesson: 2, hours: null, title: 'Màu sắc và hiển thị', short: 'Màu sắc', reference: 'Marschner & Shirley, Fundamentals of Computer Graphics (Color); IEC 61966-2-1 (sRGB); ITU-R BT.709; Porter & Duff (1984), Compositing Digital Images.' },
    { id: 'cg-03', module: 'cg1', lesson: 3, hours: null, title: 'Vẽ đường, tô vùng và khử răng cưa', short: 'Vẽ đường & tô vùng', reference: 'Bresenham (1965), Algorithm for Computer Control of a Digital Plotter; Foley, van Dam et al., Computer Graphics: Principles and Practice; Khronos OpenGL Wiki — Multisampling.' },
    { id: 'cg-04', module: 'cg1', lesson: 4, hours: null, title: 'Biến đổi hình học 2D', short: 'Biến đổi 2D', reference: 'Foley, van Dam et al., Computer Graphics: Principles and Practice (Geometrical Transformations); Marschner & Shirley, Fundamentals of Computer Graphics (Transformation Matrices).' },
    { id: 'cg-05', module: 'cg1', lesson: 5, hours: null, title: 'Khung nhìn và xén hình 2D', short: 'Khung nhìn & xén hình', reference: 'Foley, van Dam et al., Computer Graphics: Principles and Practice (Clipping); Sutherland & Hodgman (1974), Reentrant Polygon Clipping; Liang & Barsky (1984), A New Concept and Method for Line Clipping.' },
    { id: 'cg-06', module: 'cg2', lesson: 1, hours: null, title: 'Biến đổi 3D, camera và phép chiếu', short: '3D & phép chiếu', reference: 'Khronos — OpenGL 4.6 Core Specification; Khronos Vulkan Guide — Depth; Marschner & Shirley, Fundamentals of Computer Graphics (Viewing); Shoemake (1985), Animating Rotation with Quaternion Curves.' },
    { id: 'cg-07', module: 'cg2', lesson: 2, hours: null, title: 'Mô hình hóa, đường cong và mặt cong', short: 'Mô hình & đường cong', reference: 'Farin, Curves and Surfaces for CAGD; Catmull & Clark (1978), Recursively Generated B-Spline Surfaces; Lorensen & Cline (1987), Marching Cubes; Marschner & Shirley, Fundamentals of Computer Graphics (Curves).' },
    { id: 'cg-08', module: 'cg2', lesson: 3, hours: null, title: 'Khử mặt khuất và tối ưu hiển thị', short: 'Khử mặt khuất', reference: 'Foley, van Dam et al., Computer Graphics: Principles and Practice (Visible-Surface Determination); Fuchs, Kedem & Naylor (1980), On Visible Surface Generation by A Priori Tree Structures; Khronos OpenGL Wiki — Depth Test.' },
    { id: 'cg-09', module: 'cg2', lesson: 4, hours: null, title: 'Chiếu sáng, tô bóng và bóng đổ', short: 'Chiếu sáng & tô bóng', reference: 'Gouraud (1971), Continuous Shading of Curved Surfaces; Phong (1975), Illumination for Computer Generated Pictures; Blinn (1977), Models of Light Reflection; Williams (1978), Casting Curved Shadows on Curved Surfaces.' },
    { id: 'cg-10', module: 'cg2', lesson: 5, hours: null, title: 'Đường ống GPU, texture và ray tracing', short: 'GPU & ray tracing', reference: 'Khronos OpenGL Wiki — Rendering Pipeline Overview; Williams (1983), Pyramidal Parametrics; Whitted (1980), An Improved Illumination Model for Shaded Display; Kajiya (1986), The Rendering Equation.' }
  ]
}));
