import { GoogleGenAI, Part } from "@google/genai";
import type { LessonPlanGenerationData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateLessonPlan = async (data: LessonPlanGenerationData): Promise<string> => {
  const { bookSet, subject, grade, sgkFiles, ycddContents, plan5512Contents } = data;

  let basePrompt = `
Hãy đóng vai một chuyên gia thiết kế giáo dục Việt Nam, am hiểu sâu sắc về việc tích hợp năng lực số (NLS) vào giáo dục K-12 theo định hướng của Bộ Giáo dục và Đào tạo.

**Nhiệm vụ:**
Dựa vào các tài liệu chính là trang Sách giáo khoa (SGK) được cung cấp (dưới dạng ảnh hoặc văn bản), hãy xây dựng một Kế hoạch bài dạy (KHBD) hoàn chỉnh từ đầu. Đồng thời, sử dụng các tài liệu tham khảo kèm theo (nếu có) để làm giàu thêm nội dung. KHBD này phải tích hợp một cách mượt mà và hợp lý các hoạt động nhằm phát triển năng lực số cho học sinh.

**Thông tin chung:**
- **Bộ sách:** ${bookSet}
- **Môn học:** ${subject}
- **Lớp:** ${grade}
`;

  if (ycddContents.length > 0) {
    basePrompt += `\n**Tài liệu tham khảo - YCCD năng lực số:**\n`;
    ycddContents.forEach((content, index) => {
      basePrompt += `\n--- [File YCCD ${index + 1}] ---\n\`\`\`\n${content}\n\`\`\`\n`;
    });
  }

  if (plan5512Contents.length > 0) {
    basePrompt += `\n**Tài liệu tham khảo - Kế hoạch 5512/2345:**\n`;
    plan5512Contents.forEach((content, index) => {
      basePrompt += `\n--- [File KH ${index + 1}] ---\n\`\`\`\n${content}\n\`\`\`\n`;
    });
  }

  basePrompt += `
**Yêu cầu đầu ra:**
1.  **Phân tích tài liệu:** Đầu tiên, hãy phân tích kỹ lưỡng nội dung trong các trang SGK được cung cấp để xác định: Chủ đề/Tên bài học, mục tiêu kiến thức, các hoạt động gợi ý.
2.  **Xây dựng KHBD:** Tạo ra một KHBD hoàn chỉnh, chuyên nghiệp bằng Markdown, bao gồm các phần chính sau:
    *   **I. MỤC TIÊU:** Phân tích và trình bày rõ các mục tiêu về: Kiến thức, Năng lực (năng lực chung, năng lực đặc thù, năng lực số), Phẩm chất.
    *   **II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU:** Liệt kê đầy đủ các thiết bị, công cụ, và tài liệu cần thiết cho cả giáo viên và học sinh.
    *   **III. TIẾN TRÌNH DẠY HỌC:** Chia thành các hoạt động cụ thể (ví dụ: Hoạt động 1: Khởi động, Hoạt động 2: Hình thành kiến thức mới,...). Với **mỗi hoạt động**, hãy trình bày chi tiết theo đúng cấu trúc 4 bước của công văn 5512:
        *   **a) Mục tiêu:** Nêu rõ mục tiêu cần đạt được của hoạt động này.
        *   **b) Nội dung:** Mô tả nội dung chính mà học sinh cần thực hiện (ví dụ: đọc SGK, xem video, thảo luận nhóm...).
        *   **c) Sản phẩm:** Mô tả rõ sản phẩm học tập mà học sinh phải hoàn thành (ví dụ: câu trả lời, phiếu học tập, bài trình bày...).
        *   **d) Tổ chức thực hiện:** Mô tả chi tiết các bước hoạt động của giáo viên (GV) để điều phối và hoạt động của học sinh (HS) để thực hiện nhiệm vụ.
3.  **Tích hợp NLS:** Trong phần "d) Tổ chức thực hiện" của các hoạt động phù hợp, hãy sáng tạo và mô tả chi tiết cách sử dụng các công cụ số để phát triển năng lực số cho học sinh. Ghi rõ tên công cụ và cách thức triển khai.

Toàn bộ nội dung trả về phải bằng Tiếng Việt và được định dạng dưới dạng Markdown sạch đẹp, dễ đọc.

**Nội dung các trang sách giáo khoa được cung cấp để phân tích nằm ngay sau đây.**
`;
    
  const contentParts: Part[] = [];
  let sgkTextContent = '';

  for (const file of sgkFiles) {
    if (file.mimeType.startsWith('image/')) {
      contentParts.push({
        inlineData: {
          mimeType: file.mimeType,
          data: file.content // base64 string
        }
      });
    } else {
      sgkTextContent += `\n--- [Nội dung file SGK dạng văn bản] ---\n\`\`\`\n${file.content}\n\`\`\``;
    }
  }
  
  const finalPrompt = basePrompt + sgkTextContent;
  contentParts.unshift({ text: finalPrompt });


  try {
     const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: contentParts },
    });

    if (response && response.text) {
      return response.text;
    } else {
      throw new Error("Không nhận được nội dung từ API. Vui lòng thử lại.");
    }
  } catch (error) {
    console.error("Lỗi khi gọi Gemini API:", error);
    throw new Error("Gặp sự cố khi kết nối với AI. Vui lòng kiểm tra lại kết nối mạng hoặc thử lại sau.");
  }
};
