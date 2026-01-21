import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface LessonPlanDisplayProps {
  generatedPlan: string;
  isLoading: boolean;
  error: string | null;
  onNewPlan: () => void;
  formData: {
    topic: string;
    bookSet: string;
    subject: string;
    grade: string;
  };
}

const CopyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
);

const LessonPlanDisplay: React.FC<LessonPlanDisplayProps> = ({ generatedPlan, isLoading, error, onNewPlan, formData }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPlan).then(() => {
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
    });
  };
  
  const renderLoadingState = () => (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <svg className="animate-spin h-12 w-12 text-cyan-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <h2 className="text-2xl font-bold text-white">AI đang kiến tạo Kế hoạch bài dạy...</h2>
      <p className="text-slate-400 mt-2">Quá trình này có thể mất một chút thời gian. Xin vui lòng chờ.</p>
    </div>
  );

  const renderErrorState = () => (
    <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg">
      <h2 className="text-2xl font-bold text-red-400">Đã xảy ra lỗi</h2>
      <p className="text-slate-300 mt-2">{error}</p>
      <button
        onClick={onNewPlan}
        className="mt-6 rounded-md bg-cyan-600 px-6 py-2 text-md font-semibold text-white shadow-sm hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
      >
        Thử lại
      </button>
    </div>
  );

  const renderPlan = () => (
    <div className="bg-brand-surface border border-slate-700/50 rounded-2xl shadow-lg relative">
      <div className="p-4 sm:p-6 border-b border-slate-700/50 flex justify-between items-center">
        <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Kế hoạch Bài dạy Tích hợp NLS</h1>
            <p className="text-sm text-slate-400 mt-1">{formData.topic} - {formData.subject} {formData.grade} ({formData.bookSet})</p>
        </div>
        <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-300 bg-slate-700/50 rounded-md hover:bg-slate-700 transition-colors"
        >
            <CopyIcon className="w-4 h-4" />
            {copyStatus === 'copied' ? 'Đã sao chép!' : 'Sao chép'}
        </button>
      </div>
      <div className="p-4 sm:p-6 max-h-[70vh] overflow-y-auto">
        <div className="prose prose-invert max-w-none prose-table:border-slate-700 prose-th:bg-slate-800 prose-p:text-slate-300 prose-li:text-slate-300">
           <ReactMarkdown remarkPlugins={[remarkGfm]}>{generatedPlan}</ReactMarkdown>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-5xl mx-auto">
       <div className="mb-6 text-center">
            <button
                onClick={onNewPlan}
                className="rounded-md bg-slate-700 px-6 py-2 text-md font-semibold text-white shadow-sm hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-slate-500 transition-all"
            >
                ← Tạo kế hoạch mới
            </button>
        </div>

      {isLoading && renderLoadingState()}
      {error && !isLoading && renderErrorState()}
      {generatedPlan && !isLoading && !error && renderPlan()}
    </div>
  );
};

export default LessonPlanDisplay;
