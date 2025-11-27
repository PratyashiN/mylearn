'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewNote() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Get the authentication token
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('You must be logged in to create notes');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          content,
          tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag)
        }),
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to create note');
      }
    } catch (error) {
      setError('Error creating note. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <a 
            href="/dashboard" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
          >
            <span>←</span>
            <span>Back to Dashboard</span>
          </a>
          <h1 className="text-4xl font-bold text-gray-800">Create New Note</h1>
          <p className="text-gray-600 mt-2">Add a new note to your learning collection</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter a descriptive title"
                required
              />
            </div>

            {/* Content Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Content *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical"
                placeholder="Write your note content here... You can use markdown formatting!"
                rows={12}
                required
              />
              <p className="text-sm text-gray-500 mt-2">
                Supports markdown formatting: **bold**, *italic*, `code`, etc.
              </p>
            </div>

            {/* Tags Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Tags <span className="text-gray-500 font-normal">(comma separated)</span>
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="learning, programming, notes, tutorial"
              />
              <p className="text-sm text-gray-500 mt-2">
                Separate tags with commas. Example: "javascript, web-development, notes"
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:transform-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Creating Note...
                  </span>
                ) : (
                  'Create Note'
                )}
              </button>
              <a
                href="/dashboard"
                className="flex-1 bg-gray-500 text-white py-3 rounded-xl font-semibold text-center hover:bg-gray-600 transition-all duration-200"
              >
                Cancel
              </a>
            </div>
          </form>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 bg-blue-50 rounded-2xl p-6 border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-3">💡 Quick Tips</h3>
          <ul className="text-blue-700 text-sm space-y-2">
            <li>• Use markdown for better formatting</li>
            <li>• Add relevant tags to organize your notes</li>
            <li>• Keep titles clear and descriptive</li>
            <li>• Use code blocks for programming snippets</li>
          </ul>
        </div>
      </div>
    </div>
  );
}