import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Save } from 'lucide-react-native';
import { useNotes } from '@/src/hooks';
import { theme } from '@/src/styles';

export default function EditorScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { addNote, updateNote, getNoteById } = useNotes();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (params.id) {
      const note = getNoteById(params.id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
      }
    }
  }, [params.id, getNoteById]);

  const handleSave = () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle && !trimmedContent) {
      router.back();
      return;
    }

    if (params.id) {
      updateNote(params.id, {
        title: trimmedTitle,
        content: trimmedContent,
      });
    } else {
      addNote(trimmedTitle, trimmedContent);
    }

    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <StatusBar barStyle="dark-content" />
        <View style={styles.header}>
          <Pressable onPress={handleSave} style={styles.saveButton}>
            <Save size={24} color={theme.colors.black} strokeWidth={2.5} />
          </Pressable>
        </View>
        <View style={styles.content}>
          <TextInput
            style={styles.titleInput}
            placeholder="Title"
            placeholderTextColor={theme.colors.gray}
            value={title}
            onChangeText={setTitle}
            autoFocus={!params.id}
            multiline={false}
          />
          <TextInput
            style={styles.bodyInput}
            placeholder="Start writing..."
            placeholderTextColor={theme.colors.gray}
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.border,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  saveButton: {
    padding: theme.spacing.sm,
  },
  content: {
    flex: 1,
    padding: theme.spacing.md,
  },
  titleInput: {
    fontSize: theme.typography.fontSize.xxxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
    fontFamily: theme.typography.fontFamily.regular,
    minHeight: 50,
  },
  bodyInput: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.text,
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.relaxed,
    fontFamily: theme.typography.fontFamily.regular,
  },
});

