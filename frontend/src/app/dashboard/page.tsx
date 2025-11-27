'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

interface Note {
  _id: string;
  title: string;
  content: string;
  tags: string[];
}

interface User {
  _id: string;
  name: string;
  email: string;
}

export default function Dashboard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [user, setUser] = useState<User | null>(null); // Add this line
  const router = useRouter();

  useEffect(() => {
    // Add this useEffect for user data
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/notes', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const notesData = await response.json();
        setNotes(notesData);
      } else {
        console.log('Failed to fetch notes');
      }
    } catch (error) {
      console.log('Backend connection failed');
    }
  };

  const handleEdit = (noteId: string) => {
    router.push(`/notes/${noteId}`);
  };

  const handleDelete = async (noteId: string) => {
    if (confirm('Are you sure you want to delete this note?')) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/api/notes/${noteId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          fetchNotes();
        } else {
          alert('Failed to delete note');
        }
      } catch (error) {
        alert('Error deleting note');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Notes</h1>
          <p className="text-gray-600 text-lg">Organize your thoughts and learning journey</p>
        </div>

        {/* User Info and Create Button */}
        <div className="flex justify-between items-center mb-8">
          {/* User Info Section - PUT THE CODE HERE */}
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-full p-3 shadow-lg">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Welcome back, {user?.name || 'User'}!
              </h2>
              <p className="text-gray-600">{notes.length} notes in your collection</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <a 
              href="/notes/new" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold flex items-center space-x-2"
            >
              <span>+</span>
              <span>Create New Note</span>
            </a>
            <button
              onClick={handleLogout}
              className="bg-gray-500 text-white px-4 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📝</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">No notes yet</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Start your learning journey by creating your first note. Organize your thoughts, code snippets, and ideas in one place.
            </p>
            <a 
              href="/notes/new" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-200 inline-block font-semibold"
            >
              Create Your First Note
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {notes.map(note => (
              <div 
                key={note._id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
              >
                {/* Note Header */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-800 line-clamp-2 leading-tight">
                      {note.title}
                    </h3>
                    <div className="flex space-x-2 ml-3">
                      <button
                        onClick={() => handleEdit(note._id)}
                        className="bg-white text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm border border-blue-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(note._id)}
                        className="bg-white text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm border border-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {note.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Note Content */}
                <div className="p-6">
                  <div className="prose prose-sm max-w-none text-gray-600 mb-4 line-clamp-4">
                    <ReactMarkdown>
                      {note.content.length > 200 ? `${note.content.substring(0, 200)}...` : note.content}
                    </ReactMarkdown>
                  </div>
                  
                  {/* Note Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2 text-gray-500">
                      <span className="text-sm">📖</span>
                      <span className="text-xs">{Math.ceil(note.content.length / 200)} min read</span>
                    </div>
                    <div className="text-gray-400 text-xs">
                      Just now
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-12">
          <a 
            href="/" 
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 font-medium"
          >
            <span>←</span>
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </div>
  );
}