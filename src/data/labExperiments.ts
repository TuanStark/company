export interface LabExperiment {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tech: string[];
  type: 'matrix' | 'particles' | 'geometry' | 'chrome';
  metrics: string;
}

export const labExperimentsData: LabExperiment[] = [
  {
    id: 'exp-01',
    number: '01',
    title: 'NGHỆ THUẬT CHỮ TẠO SINH',
    category: 'CHỮ ĐỘNG LỰC HỌC BIẾN THIÊN',
    year: '2026',
    description: 'Hệ thống lưới monospace co giãn đàn hồi và biến dạng sống động theo vận tốc con trỏ và khoảng cách tiếp cận.',
    tech: ['HTML5 Canvas 2D', 'Vật Lý Verlet', 'Nội Suy Động Lực Học'],
    type: 'matrix',
    metrics: '1,200 Điểm Nút Tương Tác'
  },
  {
    id: 'exp-02',
    number: '02',
    title: 'HẠT KHÔNG GIAN WEBGL',
    category: 'TRƯỜNG VECTOR TOÁN HỌC',
    year: '2026',
    description: '3,000 hạt vector không gian chuyển động quay quanh điểm kỳ dị hấp dẫn với lực đẩy con trỏ và vệt suy giảm vận tốc.',
    tech: ['Three.js', 'BufferGeometry', 'Additive Blending', 'Trường Lực Vector'],
    type: 'particles',
    metrics: '3,000 Đỉnh Đồ Họa Thời Gian Thực'
  },
  {
    id: 'exp-03',
    number: '03',
    title: 'HÌNH HỌC 3D TƯƠNG TÁC',
    category: 'CẤU TRÚC ĐA DIỆN TỰ SINH',
    year: '2025',
    description: 'Hệ khung dây đa diện đồng tâm tự lắp ghép và dao động theo hàm sóng điều hòa với vật lý lò xo tắt dần.',
    tech: ['Three.js', 'Shader Khung Dây Wireframe', 'Dao Động Điều Hòa'],
    type: 'geometry',
    metrics: 'Vô Hạn Hình Thái Tự Sinh'
  },
  {
    id: 'exp-04',
    number: '04',
    title: 'SÓNG KIM LOẠI LỎNG SHADER',
    category: 'BIẾN DẠNG BỀ MẶT GLSL',
    year: '2025',
    description: 'Mô phỏng bề mặt kim loại lỏng thời gian thực với tán xạ quang học đa sắc và phản xạ gương vật lý chân thực.',
    tech: ['Shader Mảnh GLSL', 'Phản Xạ Fresnel', 'Nhiễu Simplex Noise'],
    type: 'chrome',
    metrics: '60 FPS Pixel Shaders'
  }
];
