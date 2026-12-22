/*
 * Khóa học 01 · Mạng máy tính tổng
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
  id: 'network',
  number: '01',
  name: 'Mạng máy tính tổng',
  short: 'Mạng máy tính',
  tag: 'MẠNG MÁY TÍNH',

  // Giới thiệu khóa học
  kicker: 'MẠNG MÁY TÍNH · 2026',
  summary: 'Đi từ mô hình tham chiếu, đường truyền và địa chỉ IP đến tầng vận chuyển, DNS, web, bảo mật và xử lý sự cố mạng.',
  outcomes: [
    'Phân biệt mô hình OSI và TCP/IP, chuyển mạch gói và chuyển mạch kênh, băng thông và độ trễ.',
    'Hiểu Ethernet, địa chỉ MAC, switch, ARP và VLAN.',
    'Đọc địa chỉ IPv4/IPv6, chia subnet với CIDR; biết NAT và cổng mặc định.',
    'Giải thích định tuyến (longest prefix match, OSPF, BGP) và cách TCP, UDP truyền dữ liệu.',
    'Nắm DNS, HTTP, TLS, tường lửa, VPN; tìm lỗi bằng ping và traceroute.'
  ],

  // Dữ liệu
  facts: 'courses/network/facts.tsv',
  factColumns: ['topic', 'label', 'prompt', 'answer', 'distractors', 'scenario', 'explanation'],
  bank: 'courses/network/ques.md',
  questionCount: 3000,
  anchorCount: 100,
  formsPerAnchor: 30,
  typeCount: 600,
  moduleCounts: { net1: 1500, net2: 1500 },
  difficultyCounts: { 'Dễ': 200, 'Trung bình': 800, 'Nâng cao': 2000 },
  questionsPerTopic: 300,
  minExplanationLength: 160,
  sourceTitle: 'Lưu ý nội dung:',
  sourceBody: 'ngân hàng gồm 100 ý nền × 30 biến thể, dùng để luyện tập. Hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.',

  // Màn hình tạo lượt trắc nghiệm
  setup: { allNumber: '1+2', allTag: 'TỔNG HỢP', allKicker: 'MẠNG MÁY TÍNH TỔNG', allTitle: 'Ôn toàn bộ môn', allSummary: 'Ôn tổng hợp · 100 ý nền', topicSubtitle: '10 chủ đề · 3.000 biến thể có giải thích' },

  modules: [
    { id: 'net1', short: 'Học phần 1', name: 'Nền tảng và hạ tầng mạng máy tính', tag: 'MẠNG · HỌC PHẦN 1', lessons: 5, hours: null },
    { id: 'net2', short: 'Học phần 2', name: 'Dịch vụ, ứng dụng và an toàn mạng', tag: 'MẠNG · HỌC PHẦN 2', lessons: 5, hours: null }
  ],
  topics: [
    { id: 'net-01', module: 'net1', lesson: 1, hours: null, title: 'Mô hình và nền tảng mạng', short: 'Mô hình & nền tảng', reference: 'Kurose & Ross, Computer Networking: A Top-Down Approach — chương 1; RFC 791 và RFC 793.' },
    { id: 'net-02', module: 'net1', lesson: 2, hours: null, title: 'Tầng vật lý và đường truyền', short: 'Vật lý & đường truyền', reference: 'Kurose & Ross, Computer Networking: A Top-Down Approach — chương 1; Nyquist và Shannon theorem.' },
    { id: 'net-03', module: 'net1', lesson: 3, hours: null, title: 'Tầng liên kết và Ethernet', short: 'Liên kết & Ethernet', reference: 'IEEE 802.3 Ethernet; RFC 826 (ARP); Kurose & Ross — chương 4.' },
    { id: 'net-04', module: 'net1', lesson: 4, hours: null, title: 'Địa chỉ IP và subnet', short: 'Địa chỉ IP & subnet', reference: 'RFC 791 (IPv4); RFC 8200 (IPv6); RFC 1918; RFC 4632 (CIDR).' },
    { id: 'net-05', module: 'net1', lesson: 5, hours: null, title: 'Định tuyến và IP', short: 'Định tuyến & IP', reference: 'RFC 791; RFC 1812; RFC 4271 (BGP); RFC 2328 (OSPF); Kurose & Ross — chương 4.' },
    { id: 'net-06', module: 'net2', lesson: 1, hours: null, title: 'Tầng vận chuyển', short: 'Tầng vận chuyển', reference: 'RFC 793 (TCP); RFC 768 (UDP); Kurose & Ross — chương 3.' },
    { id: 'net-07', module: 'net2', lesson: 2, hours: null, title: 'DNS và tên miền', short: 'DNS & tên miền', reference: 'RFC 1034, RFC 1035 và RFC 4033–4035 (DNSSEC); Kurose & Ross — chương 2.' },
    { id: 'net-08', module: 'net2', lesson: 3, hours: null, title: 'HTTP và ứng dụng web', short: 'HTTP & ứng dụng web', reference: 'RFC 9110 (HTTP Semantics); RFC 9113 (HTTP/3); RFC 6455 (WebSocket); MDN Web Docs.' },
    { id: 'net-09', module: 'net2', lesson: 4, hours: null, title: 'Bảo mật mạng', short: 'Bảo mật mạng', reference: 'RFC 8446 (TLS 1.3); NIST SP 800-41; OWASP Top 10; Kurose & Ross — chương 8.' },
    { id: 'net-10', module: 'net2', lesson: 5, hours: null, title: 'Hiệu năng và khắc phục sự cố', short: 'Hiệu năng & sự cố', reference: 'RFC 792 (ICMP); RFC 1191 (Path MTU Discovery); RFC 1323 (TCP extensions for high performance); Cisco networking academy materials.' }
  ]
}));
