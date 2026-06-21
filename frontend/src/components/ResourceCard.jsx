import React, { useState } from 'react';

const ResourceCard = ({ resource, onEdit, onDelete }) => {
  const { _id, title, subject, semester, link } = resource;
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-3">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
            Semester {semester}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 mb-1 leading-snug break-words">
          {title}
        </h3>
        
        <p className="text-sm font-medium text-slate-500 mb-4 break-words">
          Subject: <span className="text-slate-700">{subject}</span>
        </p>
      </div>

      <div className="mt-auto">
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-xs font-medium text-blue-600 hover:text-blue-800 underline break-all block mb-5"
        >
          View Material &rarr;
        </a>

        <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
          {showConfirm ? (
            <>
              <button 
                onClick={() => {
                  onDelete(_id);
                  setShowConfirm(false);
                }}
                className="flex-1 px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded transition-colors cursor-pointer"
              >
                Confirm
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => onEdit(resource)}
                className="flex-1 px-3 py-1.5 text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded transition-colors cursor-pointer"
              >
                Edit
              </button>
              <button 
                onClick={() => setShowConfirm(true)}
                className="flex-1 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded transition-colors cursor-pointer"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
