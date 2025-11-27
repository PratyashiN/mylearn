import { useState, useEffect } from 'react';
import { Note } from '@/types';
import api from '@/lib/axios';

export const useNotes = (searchTerm: string = '', selectedTag: string = '') => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (selectedTag) params.append('tag', selectedTag);

        const response = await api.get(`/notes?${params.toString()}`);
        setNotes(response.data);
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch notes');
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [searchTerm, selectedTag]);

  const createNote = async (noteData: Partial<Note>): Promise<Note> => {
    const response = await api.post('/notes', noteData);
    setNotes(prev => [response.data, ...prev]);
    return response.data;
  };

  const updateNote = async (id: string, noteData: Partial<Note>): Promise<Note> => {
    const response = await api.put(`/notes/${id}`, noteData);
    setNotes(prev => prev.map(note => note._id === id ? response.data : note));
    return response.data;
  };

  const deleteNote = async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
    setNotes(prev => prev.filter(note => note._id !== id));
  };

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote
  };
};