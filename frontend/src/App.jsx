import React, { useState, useEffect } from 'react';
import ResourceForm from './components/ResourceForm';
import ResourceList from './components/ResourceList';

const API_URL = 'http://localhost:5000/api/resources';

function App() {
  const [resources, setResources] = useState([]);
  const [editingResource, setEditingResource] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all resources on mount
  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch resources');
      }
      const data = await response.json();
      setResources(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrUpdate = async (formData) => {
    setError(null);
    try {
      let response;
      if (editingResource) {
        // Update (PUT)
        response = await fetch(`${API_URL}/${editingResource._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
      } else {
        // Create (POST)
        response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Operation failed');
      }

      // Reset editing state and refresh resources
      setEditingResource(null);
      fetchResources();
    } catch (err) {
      alert(err.message);
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete resource');
      }

      // If we were editing this resource, cancel the edit mode
      if (editingResource && editingResource._id === id) {
        setEditingResource(null);
      }

      fetchResources();
    } catch (err) {
      alert(err.message);
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎓</span>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              Student Resource Tracker
            </h1>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded">
            Academic Materials
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded text-sm flex justify-between items-center">
            <span><strong>Error:</strong> {error}</span>
            <button onClick={fetchResources} className="underline font-semibold hover:text-red-900 cursor-pointer">
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <ResourceForm 
                onSubmit={handleAddOrUpdate}
                editingResource={editingResource}
                onCancelEdit={() => setEditingResource(null)}
              />
            </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-base font-bold text-slate-800">
                Study Materials List ({resources.length})
              </h2>
              <button 
                onClick={fetchResources}
                disabled={loading}
                className="text-xs text-blue-600 hover:text-blue-800 font-semibold cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Refreshing...' : 'Refresh List'}
              </button>
            </div>

            {loading && resources.length === 0 ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <ResourceList 
                resources={resources}
                onEdit={setEditingResource}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
