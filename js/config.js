/**
 * Cấu hình tập trung cho Landing Page Cờ Vây Nhập Môn.
 * Chỉ dùng biến toàn cục window.SITE_CONFIG để chạy mượt cả offline (file://) lẫn online.
 */
window.SITE_CONFIG = {
  brandName: "Cờ Vây Nhập Môn",
  brandSub: "",

  classStatus: {
    currentRegistered: 0,
    targetStudents: 6,
    maxStudents: 10,
    showProgress: false
  },

  scheduleText: "Tối Thứ 4 & tối Thứ 7 hằng tuần",
  ageGroup: "Từ 15 tuổi trở lên",

  registration: {
    // Các chế độ hỗ trợ: "offline-demo" | "formspree" | "web3forms" | "google-form"
    mode: "offline-demo",
    formspreeEndpoint: "",
    web3formsAccessKey: "",
    googleFormUrl: ""
  },

  contact: {
    // Điền link/SĐT thật để tự động kích hoạt nút liên hệ ở Mục 06 & Mục 08; để trống sẽ hiển thị trạng thái chờ cập nhật.
    facebookUrl: "",
    instagramUrl: "",
    zaloUrl: "",
    phoneDisplay: "",
    messengerUrl: "",
    email: ""
  },

  instructor: {
    name: "Nguyễn Minh Hiếu",
    role: "Chụp ảnh · Làm phim · Cờ vây",
    // Điền đường dẫn ảnh chân dung thật (ví dụ: "assets/chan-dung.jpg"); để trống để hiển thị khung ấn triện tối giản.
    photoUrl: "",
    paragraphs: [
      "Mình là <strong>Hiếu</strong>, yêu thích chụp ảnh, làm phim và cờ vây — đặc biệt quan tâm đến việc phổ biến bộ môn này cùng những câu chuyện xoay quanh nó.",
      "Mình từng mất <strong>hơn 1 năm</strong> tự mày mò mới đạt <strong>12 kyu</strong> <em>(chơi trọn ván 19×19 bài bản, kiểm soát thời gian tốt)</em>, nhưng khi có thầy hướng dẫn thì chỉ mất <strong>2 tháng</strong> để bật lên <strong>9 kyu</strong>. Sau này, lúc dạy lại cho cháu mình hay những người bạn, mình càng thấm thía cách thầy dạy tư duy thay vì sa vào cục bộ — và rút ra một điều: muốn giữ cờ vây thú vị với người mới, <strong>quãng đường tự vận hành được một ván 19×19 tiêu chuẩn phải ngắn nhất có thể</strong>, mà <strong>xây dựng tư duy trước chính là chìa khóa để đi nhanh</strong>.",
      "Đó cũng là lý do khóa học <strong>12 buổi</strong> này được chắt lọc đúng vào phần lõi cần thiết nhất — để bạn không phải đi vòng vèo nhiều tháng trời như mình trước đây, mà sớm chạm tới niềm vui trọn vẹn trên bàn cờ lớn."
    ],
    details: [
      { label: "Trình độ", value: "2d Fox / Tygem · 2 kyu OGS" },
      { label: "Định hướng", value: "Lên bàn 19×19 sớm, học qua nguyên lý & phục kỳ" }
    ]
  }
};
