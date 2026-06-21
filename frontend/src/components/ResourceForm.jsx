import React, { useState, useEffect } from 'react';

const ResourceForm = ({ onSubmit, editingResource, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    semester: '',
    link: ''
  });
  
  useEffect(() => {
    if (editingResource) {
      setFormData({
        title: editingResource.title,
        subject: editingResource.subject,
        semester: editingResource.semester,
        link: editingResource.link
      });
    } else {
      setFormData({
        title: '',
        subject: '',
        semester: '',
        link: ''
      });
    }
  }, [editingResource]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.subject.trim() || !formData.semester || !formData.link.trim()) {
      alert('Please fill out all input.');
      return;
    }
    onSubmit(formData);
    // Clear if not editing
    if (!editingResource) {
      setFormData({
        title: '',
        subject: '',
        semester: '',
        link: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm w-full">
      <h2 className="text-lg font-bold text-slate-800 mb-4">
        {editingResource ? 'Edit Resource' : 'Add Study Material'}
      </h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Title
          </label>
          <input 
            type="text" 
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. DBMS Notes"
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
            required
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Subject
          </label>
          <input 
            type="text" 
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g. Database Management System"
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
            required
          />
        </div>

        <div>
          <label htmlFor="semester" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Semester
          </label>
          <input 
            type="number" 
            id="semester"
            name="semester"
            min="1"
            max="12"
            value={formData.semester}
            onChange={handleChange}
            placeholder="e.g. 2"
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
            required
          />
        </div>

        <div>
          <label htmlFor="link" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Resource Link
          </label>
          <input 
            type="url" 
            id="link"
            name="link"
            value={formData.link}
            onChange={handleChange}
            placeholder="https://drive.google.com/..."
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
            required
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button 
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-sm transition-colors cursor-pointer"
        >
          {editingResource ? 'Update' : 'Add Material'}
        </button>
        {editingResource && (
          <button 
            type="button"
            onClick={onCancelEdit}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded text-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ResourceForm;
