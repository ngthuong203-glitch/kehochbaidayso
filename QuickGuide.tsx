import React from 'react';

const QuickGuide: React.FC = () => {
  const steps = [
    { number: 1, text: 'Chọn thông tin bộ sách, môn học và khối lớp.' },
    { number: 2, text: 'Bắt buộc: Tải lên ảnh chụp hoặc file (.pdf, .docx) trang sách giáo khoa của bài học.' },
    { number: 3, text: 'Tùy chọn: Tải các file YCCD Năng lực số hoặc Kế hoạch 5512 để AI tham khảo thêm.' },
    { number: 4, text: 'Nhấn nút "Tạo KHBD" và chờ AI kiến tạo kế hoạch bài dạy tích hợp năng lực số.' },
  ];

  return (
    <div className="bg-brand-sidebar p-6 rounded-lg">
      <h3 className="text-xl font-bold text-white mb-5">
        Hướng dẫn nhanh
      </h3>
      <div className="space-y-4">
        {steps.map((step) => (
          <div key={step.number} className="flex items-start gap-4">
            <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-slate-700/80 rounded-full text-xs font-bold text-white">
              {step.number}
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickGuide;
