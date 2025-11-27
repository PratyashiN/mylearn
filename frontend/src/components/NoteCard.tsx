'use client';

import React from 'react';
import Link from 'next/link';
import { Note } from '@/types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white truncate">
          {note.title}
        </h3>
        <div className="flex space-x-2">
          <Link
            href={`/notes/${note._id}`}
            className="text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(note._id)}
            className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="prose dark:prose-invert max-w-none mb-4">
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
          {note.content.substring(0, 150)}
          {note.content.length > 150 && '...'}
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex flex-wrap gap-1">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formatDate(note.updatedAt)}
        </span>
      </div>
    </div>
  );
};

export default NoteCard;