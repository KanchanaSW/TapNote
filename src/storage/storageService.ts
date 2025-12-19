import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  NOTES: 'tapnote-notes',
} as const;

/**
 * Storage service for managing notes persistence
 * Uses AsyncStorage for Expo compatibility
 */
export const storageService = {
  /**
   * Save notes array to storage
   */
  saveNotes: async (notes: Note[]): Promise<void> => {
    try {
      const notesJson = JSON.stringify(notes);
      await AsyncStorage.setItem(STORAGE_KEYS.NOTES, notesJson);
    } catch (error) {
      console.error('Error saving notes to storage:', error);
      throw error;
    }
  },

  /**
   * Load notes array from storage
   */
  loadNotes: async (): Promise<Note[]> => {
    try {
      const notesJson = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
      if (!notesJson) {
        return [];
      }
      return JSON.parse(notesJson) as Note[];
    } catch (error) {
      console.error('Error loading notes from storage:', error);
      return [];
    }
  },

  /**
   * Clear all notes from storage
   */
  clearNotes: async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.NOTES);
    } catch (error) {
      console.error('Error clearing notes from storage:', error);
      throw error;
    }
  },
};

/**
 * Note type definition
 */
export interface Note {
  id: string;
  title: string;
  content: string;
  timestamp: number;
  isArchived: boolean;
}

