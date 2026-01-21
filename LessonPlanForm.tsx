import React from 'react';
import type { LessonPlanData } from '../types';
import { FileUpload } from './FileUpload';
import { FileTextIcon } from './icons/FileTextIcon';
import { UploadIcon } from './icons/UploadIcon';

interface LessonPlanFormProps {
  formData: LessonPlanData;
  setFormData: React.Dispatch<React.SetStateAction<LessonPlanData>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const Panel: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
  <div className="bg-brand-surface p-6 rounded-lg border border-slate-700/50">
    <h2 className="text-lg font-semibold text-gray-200 flex items-center">
      <span className="w-1 h-5 bg-brand-cyan mr-3 rounded-full"></span>
      {title}
    </h2>
    <div className="mt-6">
      {children}
    </div>
  </div>
);

const formFieldClasses = "w-full bg-slate-800 border border-slate-700 rounded-md py-2.5 px-4 text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300";
const formLabelClasses = "block text-sm font-medium text-slate-400 mb-2";

const subjects = [
    "Toán", "Ngữ văn", "Tiếng Anh", "Lịch sử", "Địa lí", "Giáo dục công dân",
    "Vật lí", "Hóa học", "Sinh học", "Tin học", "Công nghệ", "Giáo dục thể chất",
    "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm"
];

const grades = Array.from({ length: 12 }, (_, i) => `Khối ${i + 1}`);
const bookSets = ["Cánh Diều", "Kết nối tri thức với cuộc sống", "Chân trời sáng tạo"];

const LessonPlanForm: React.FC<LessonPlanFormProps> = ({ formData, setFormData, onSubmit, isLoading }) => {
  
  const handleFileChange = (field: keyof LessonPlanData) => (files: File[]) => {
    setFormData(prev => ({ ...prev, [field]: files }));
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = formData.bookSet && formData.subject && formData.grade && formData.sgkFile.length > 0;

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <Panel title="Thông tin Kế hoạch bài dạy">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor="bookSet" className={formLabelClasses}>Bộ sách</label>
            <select id="bookSet" name="bookSet" value={formData.bookSet} onChange={handleChange} required className={formFieldClasses}>
              <option value="" disabled>Chọn bộ sách</option>
              {bookSets.map(bs => <option key={bs} value={bs}>{bs}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="subject" className={formLabelClasses}>Môn học</label>
            <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required className={formFieldClasses}>
              <option value="" disabled>Chọn môn học</option>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="grade" className={formLabelClasses}>Khối lớp</label>
            <select id="grade" name="grade" value={formData.grade} onChange={handleChange} required className={formFieldClasses}>
              <option value="" disabled>Chọn khối lớp</option>
              {grades.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </Panel>

      <Panel title="Tài liệu đầu vào">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FileUpload 
                icon={<FileTextIcon className="w-10 h-10 text-brand-cyan" />}
                title="Tải SGK"
                description="File bài học (.pdf, .png)"
                acceptedMimeTypes="image/png,image/jpeg,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onFileSelect={handleFileChange('sgkFile')}
                required
            />
            <FileUpload 
                icon={<UploadIcon className="w-10 h-10 text-slate-400" />}
                title="Tải YCCD năng lực số"
                description="Tài liệu tham khảo (nếu có)"
                acceptedMimeTypes="application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onFileSelect={handleFileChange('ycddFile')}
            />
            <FileUpload 
                icon={<UploadIcon className="w-10 h-10 text-slate-400" />}
                title="Tải KH 5512/2345"
                description="Tài liệu tham khảo (nếu có)"
                acceptedMimeTypes="application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onFileSelect={handleFileChange('plan5512File')}
            />
        </div>
      </Panel>
      
      <div>
        <button
          type="submit"
          disabled={isLoading || !isFormValid}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-cyan-500 disabled:bg-slate-700 disabled:cursor-not-allowed disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-cyan-500"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Đang kiến tạo...
            </>
          ) : (
            <>
              Tạo KHBD Tích hợp Năng lực số
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default LessonPlanForm;