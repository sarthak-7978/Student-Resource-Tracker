import React from 'react';
import ResourceCard from './ResourceCard';

const ResourceList = ({ resources, onEdit, onDelete }) => {
  if (resources.length === 0) {
    return (
      <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-300 rounded-lg">
        <p className="text-slate-500 font-medium">No study materials found.</p>
        <p className="text-slate-400 text-xs mt-1">Add your first resource to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {resources.map((resource) => (
        <ResourceCard 
          key={resource._id} 
          resource={resource} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default ResourceList;
