/**
 * Tên dự án: App Học Tiếng Trung 
 * Phong cách: Modern Chinoiserie (Tân Cổ Điển Á Đông)
 * Đặc trưng chính: Sang trọng, tối giản, kết hợp màu sắc truyền thống (Đỏ/Vàng/Ngọc bích) trên nền UI hiện đại.
 */

export const chinoiserieTheme = {
  // 1. BẢNG MÀU CHÍNH (COLORS)
  colors: {
    // Đỏ chu sa (Cinnabar Red) - Màu chủ đạo, không quá chói như đỏ cờ, mang vẻ đẹp cổ phong nhưng sang.
    primaryRed: "#C82A2A", 
    
    // Vàng hoàng kim (Imperial Gold) - Dùng làm điểm nhấn, viền (border), hoặc các icon lấp lánh.
    accentGold: "#D4AF37", 
    
    // Xanh ngọc bích (Jade Green) - Dùng cho các trạng thái "Hoàn thành", "Đúng" (rất hợp với app học tập).
    jadeGreen: "#359A72", 
    
    // Trắng ngà/giấy xuyến chỉ (Rice Paper/Cream) - Dùng làm màu nền (background) cho app, giúp dịu mắt và tạo cảm giác vintage.
    bgCream: "#FBF9F6", 
    
    // Màu mực tàu (Ink Black) - Dùng cho Text và chữ Hán tự. Không dùng đen tuyền (#000) để tránh bị gắt.
    textInk: "#222222" 
  },

  // 2. PHÔNG CHỮ (TYPOGRAPHY)
  typography: {
    // Font cho UI tiếng Việt/Anh (Hiện đại, dễ đọc)
    sans: "'Inter', 'Plus Jakarta Sans', sans-serif",
    
    // Font cho Hán tự (Chữ "Hảo" - 好) - Khuyến nghị dùng font Serif để ra chất Chinoiserie
    hanziSerif: "'Noto Serif SC', 'Zhi Mang Xing', serif", 
  },

  // 3. HIỆU ỨNG & HÌNH KHỐI (STYLE PROMPT VARIABLES)
  styles: {
    // Độ bo góc: Hiện đại thì không làm vuông vức quá, cũng không tròn vo.
    borderRadius: {
      card: "16px",
      button: "8px",
    },
    
    // Đổ bóng: Rất tinh tế, sử dụng bóng có pha chút màu đỏ/gold để tạo chiều sâu thay vì bóng đen xám.
    boxShadow: {
      softRed: "0 10px 25px -5px rgba(200, 42, 42, 0.15)",
      glowGold: "0 0 15px rgba(212, 175, 55, 0.3)"
    },

    // Đường viền: Thường dùng các đường line vàng gold mỏng 1px để phân cách.
    border: "1px solid #D4AF37",
  },

  // 4. MẪU PROMPT CSS DÀNH CHO AI (Lưu lại để copy/paste sau này)
  cssPromptTemplate: `
    Tạo cho tôi UI bằng CSS/Tailwind dựa trên theme Modern Chinoiserie sau:
    - Nền app màu trắng ngà ngả vàng (Cream/Rice Paper).
    - Khối nổi (Card) có màu trắng tinh, bo góc 16px, đổ bóng nhẹ có chút sắc đỏ (Soft Red Shadow).
    - Ở giữa là chữ Hán tự "好" (Hảo) size siêu to, font chữ Serif cổ điển, màu Đỏ Chu Sa (Cinnabar Red).
    - Các nút bấm (Buttons) hoặc viền trang trí sử dụng màu Vàng Hoàng Kim (Imperial Gold) mỏng 1px.
  `
};

export default chinoiserieTheme;