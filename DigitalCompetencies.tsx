import React from 'react';

const competencies = [
  "Khai thác dữ liệu và thông tin",
  "Giao tiếp và Hợp tác",
  "Sáng tạo nội dung số"
];

const DigitalCompetencies: React.FC = () => {
  return (
    <div className="bg-brand-surface p-6 rounded-lg border border-slate-700/50">
      <h3 className="text-lg font-semibold text-gray-200">
        Miền năng lực số
      </h3>
      <ul className="mt-4 space-y-2">
        {competencies.map((comp) => (
          <li key={comp} className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
            <span className="text-slate-300 text-sm">{comp}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DigitalCompetencies;
