import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { storageService, type Note } from '../storage/storageService';

interface NotesContextType {
  notes: Note[];
  isLoading: boolean;
  addNote: (title: string, content: string) => void;
  updateNote: (id: string, updates: Partial<Omit<Note, 'id' | 'timestamp'>>) => void;
  deleteNote: (id: string) => void;
  getNoteById: (id: string) => Note | undefined;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load notes from storage on mount
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const loadedNotes = await storageService.loadNotes();
        // Sort by newest first (highest timestamp)
        const sortedNotes = loadedNotes.sort((a, b) => b.timestamp - a.timestamp);
        setNotes(sortedNotes);
      } catch (error) {
        console.error('Error loading notes:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadNotes();
  }, []);

  /**
   * Add a new note
   */
  const addNote = useCallback((title: string, content: string) => {
    const newNote: Note = {
      id: uuidv4(),
      title: title.trim(),
      content: content.trim(),
      timestamp: Date.now(),
      isArchived: false,
    };

    setNotes((prevNotes) => {
      // Add new note at the beginning (newest first)
      const updatedNotes = [newNote, ...prevNotes];
      // Sync to storage immediately (fire and forget)
      storageService.saveNotes(updatedNotes).catch((error) => {
        console.error('Error saving note:', error);
      });
      return updatedNotes;
    });
  }, []);

  /**
   * Update an existing note
   */
  const updateNote = useCallback((id: string, updates: Partial<Omit<Note, 'id' | 'timestamp'>>) => {
    setNotes((prevNotes) => {
      const updatedNotes = prevNotes.map((note) => {
        if (note.id === id) {
          return {
            ...note,
            ...updates,
            // Update timestamp if content or title changed
            timestamp: updates.title !== undefined || updates.content !== undefined 
              ? Date.now() 
              : note.timestamp,
          };
        }
        return note;
      });
      
      // Sort by newest first after update
      const sortedNotes = updatedNotes.sort((a, b) => b.timestamp - a.timestamp);
      // Sync to storage immediately (fire and forget)
      storageService.saveNotes(sortedNotes).catch((error) => {
        console.error('Error updating note:', error);
      });
      return sortedNotes;
    });
  }, []);

  /**
   * Delete a note
   */
  const deleteNote = useCallback((id: string) => {
    setNotes((prevNotes) => {
      const updatedNotes = prevNotes.filter((note) => note.id !== id);
      // Sync to storage immediately (fire and forget)
      storageService.saveNotes(updatedNotes).catch((error) => {
        console.error('Error deleting note:', error);
      });
      return updatedNotes;
    });
  }, []);

  /**
   * Get a specific note by ID
   */
  const getNoteById = useCallback((id: string) => {
    return notes.find((note) => note.id === id);
  }, [notes]);

  // Sort notes by newest first
  const sortedNotes = [...notes].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <NotesContext.Provider
      value={{
        notes: sortedNotes,
        isLoading,
        addNote,
        updateNote,
        deleteNote,
        getNoteById,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}

