import React from 'react';

interface TemplateProps {
  title?: string;
  description?: string;
}

export const Template: React.FC<TemplateProps> = ({ 
  title = "Ready Template Component", 
  description = "This is a basic template you can customize!" 
}) => {
  return (
    <div className="p-6 border rounded-lg shadow-sm bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
      <h2 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-zinc-100">{title}</h2>
      <p className="text-zinc-600 dark:text-zinc-400">{description}</p>
      
      <div className="mt-4 flex gap-3">
        <button className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-md font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
          Primary Action
        </button>
        <button className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-md font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
          Secondary
        </button>
      </div>
    </div>
  );
};
