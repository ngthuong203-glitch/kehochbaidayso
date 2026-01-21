import React from 'react';

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6-11A2 2 0 0 0 4.063 1.5l11 6A2 2 0 0 0 16.5 9.063Z" />
    <path d="M15.5 9.937A2 2 0 0 0 14.063 8.5l-11-6A2 2 0 0 0 1.5 4.063l6 11A2 2 0 0 0 9.063 16.5Z" />
    <path d="M22 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    <path d="M13 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
  </svg>
);
